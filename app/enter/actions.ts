"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkCode, normalise, sameSecret, signSession, type Session } from "@/access/codes";
import { COOKIE, OWNER_HOURS, cookieOptions, ownerPasscode, revokedCodes, secret } from "@/access/config";

export type EnterState = { error?: string };

function safeNext(value: string): string {
  return /^\/(?!\/)[^\\\s]*$/.test(value) && !value.startsWith("/enter") ? value : "/";
}

export async function enter(_: EnterState, form: FormData): Promise<EnterState> {
  const key = secret();
  if (!key) return { error: "The portfolio is not open yet." };
  const input = String(form.get("code") ?? "").trim().slice(0, 128);
  const next = safeNext(String(form.get("next") ?? "/"));

  let session: Session | null = null;
  const owner = ownerPasscode();
  if (input && owner && (await sameSecret(key, input, owner))) {
    session = { role: "owner", code: "", exp: Date.now() + OWNER_HOURS * 3_600_000 };
  } else {
    const exp = await checkCode(key, input, revokedCodes());
    if (exp) session = { role: "guest", code: normalise(input), exp };
  }

  if (!session) {
    await new Promise((r) => setTimeout(r, 700));
    return { error: "This code is not valid. Check it against your invitation." };
  }

  (await cookies()).set(COOKIE, await signSession(key, session), cookieOptions(session.exp));
  redirect(session.role === "owner" && next === "/" ? "/invite" : next);
}
