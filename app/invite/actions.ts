"use server";

import { cookies } from "next/headers";
import { issueCode, readSession } from "@/access/codes";
import { COOKIE, revokedCodes, secret } from "@/access/config";
import { longDate, mailReady, previewHtml, sendInvite } from "@/access/mail";

const MAX_RECIPIENTS = 25;
const MAX_MESSAGE = 3000;
const DAYS = [7, 14, 30, 90];
const EMAIL = /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[a-z]{2,}$/i;

export type Draft = { recipients: string[]; message: string; days: number };
export type Sent = { to: string; code: string; ok: boolean };
export type InviteState = {
  step: "edit" | "confirm" | "done";
  error?: string;
  draft?: Draft;
  preview?: string;
  expires?: string;
  sent?: Sent[];
};

async function ownerKey(): Promise<string> {
  const key = secret();
  const session = key ? await readSession(key, (await cookies()).get(COOKIE)?.value, revokedCodes()) : null;
  if (!key || session?.role !== "owner") throw new Error("Only David can send invitations.");
  return key;
}

function parse(form: FormData): Draft | string {
  const raw = String(form.get("recipients") ?? "");
  const recipients = [...new Set(raw.split(/[\s,;]+/).map((r) => r.trim().toLowerCase()).filter(Boolean))];
  const message = String(form.get("message") ?? "").replace(/\r\n/g, "\n").trim();
  const days = Number(form.get("days"));
  if (!recipients.length) return "Add at least one email address.";
  if (recipients.length > MAX_RECIPIENTS) return `Send to at most ${MAX_RECIPIENTS} people at a time.`;
  const bad = recipients.filter((r) => !EMAIL.test(r));
  if (bad.length) return `Check these addresses: ${bad.join(", ")}.`;
  if (!message) return "Write a message for the invitation.";
  if (message.length > MAX_MESSAGE) return `Keep the message under ${MAX_MESSAGE} characters.`;
  if (!DAYS.includes(days)) return "Choose how long the access lasts.";
  return { recipients, message, days };
}

const expiry = (days: number) => new Date(Date.now() + days * 86_400_000);

export async function invite(_: InviteState, form: FormData): Promise<InviteState> {
  const key = await ownerKey();
  const draft = parse(form);
  if (typeof draft === "string") {
    const kept = {
      recipients: String(form.get("recipients") ?? "").split(/[\s,;]+/).filter(Boolean),
      message: String(form.get("message") ?? ""),
      days: Number(form.get("days")) || 30,
    };
    return { step: "edit", error: draft, draft: kept };
  }
  const intent = String(form.get("intent"));

  if (intent === "edit") return { step: "edit", draft };
  if (intent === "review") {
    const preview = previewHtml({ message: draft.message, code: "XXXX-XXXX-XXXX-XXXX", expires: expiry(draft.days) });
    return { step: "confirm", draft, preview, expires: longDate(expiry(draft.days)) };
  }
  if (intent !== "send") return { step: "edit", draft };
  if (!mailReady()) return { step: "edit", draft, error: "Email is not configured yet." };

  const sent: Sent[] = [];
  let expires = "";
  for (const to of draft.recipients) {
    const issued = await issueCode(key, draft.days);
    expires = longDate(issued.expires);
    try {
      await sendInvite(to, { message: draft.message, code: issued.code, expires: issued.expires });
      sent.push({ to, code: issued.code, ok: true });
    } catch (err) {
      console.error("invitation failed", to, err instanceof Error ? err.message : err);
      sent.push({ to, code: issued.code, ok: false });
    }
  }
  return { step: "done", sent, expires };
}
