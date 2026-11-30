import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import nodemailer from "nodemailer";
import { site } from "@/content/site";
import { INVITE_IMAGE, INVITE_JPEG } from "@/emails/invitation-image";

const PAPER = "#f4f2ed";
const INK = "#161513";
const MUTED = "#6f6b63";
const RULE = "#d9d5cc";
const SERIF = "'Cormorant Garamond', 'Iowan Old Style', Garamond, Georgia, 'Times New Roman', serif";
const IMG_W = 300;
const IMG_H = Math.round((IMG_W * INVITE_IMAGE.height) / INVITE_IMAGE.width);
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

export type Letter = { message: string; code: string; expires: Date };

function smtp() {
  const user = process.env.INVITE_SMTP_USER ?? "";
  const pass = process.env.INVITE_SMTP_PASSWORD ?? "";
  if (!user || !pass) return null;
  return {
    host: process.env.INVITE_SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.INVITE_SMTP_PORT ?? 465),
    user,
    pass,
  };
}

/** Local development only: write the rendered email to a folder instead of sending it. */
function previewDir(): string | null {
  // Never on Vercel: there, invitations always go out by SMTP.
  return !process.env.VERCEL && process.env.INVITE_PREVIEW_DIR ? process.env.INVITE_PREVIEW_DIR : null;
}

export function mailReady(): boolean {
  return Boolean(smtp() || previewDir());
}

export function sender(): string {
  return smtp()?.user ?? site.contact.email;
}

function escape(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export function longDate(d: Date): string {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Stockholm" });
}

export const SUBJECT = `An invitation to ${site.name}`;

export function renderInvite({ message, code, expires }: Letter, image = "cid:invitation-image"): { html: string; text: string } {
  const host = new URL(site.url).host;
  const enter = `${site.url}/enter`;
  const paragraphs = message
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 18px;font-family:${SERIF};font-size:19px;line-height:1.55;color:${INK};">${escape(p).replace(/\n/g, "<br>")}</p>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(SUBJECT)}</title></head>
<body style="margin:0;padding:0;background:${PAPER};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAPER};">
<tr><td align="center" style="padding:56px 20px 64px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td style="font-family:${SERIF};font-size:15px;letter-spacing:0.42em;color:${INK};padding:0 0 44px;">${escape(site.name)}</td></tr>
<tr><td align="center" style="padding:0 0 12px;"><img src="${image}" width="${IMG_W}" height="${IMG_H}" alt="${escape(INVITE_IMAGE.title)}, a broken column by ${escape(site.person)}" style="display:block;width:${IMG_W}px;max-width:100%;height:auto;border:0;"></td></tr>
<tr><td align="center" style="padding:0 0 48px;font-family:${SANS};font-size:11px;color:${MUTED};">${escape(INVITE_IMAGE.title)}</td></tr>
<tr><td style="font-family:${SANS};font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${MUTED};padding:0 0 18px;">A private invitation from ${escape(site.person)}</td></tr>
<tr><td style="padding:0 0 18px;">${paragraphs}</td></tr>
<tr><td style="border-top:1px solid ${RULE};padding:36px 0 0;font-family:${SANS};font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${MUTED};">Your access code</td></tr>
<tr><td style="padding:14px 0 10px;font-family:${SERIF};font-size:30px;letter-spacing:0.12em;color:${INK};">${escape(code)}</td></tr>
<tr><td style="padding:0 0 36px;font-family:${SERIF};font-size:17px;line-height:1.55;color:${INK};">Enter the code at <a href="${enter}" style="color:${INK};text-decoration:underline;text-underline-offset:3px;">${host}</a>. It is personal to you and valid until ${longDate(expires)}.</td></tr>
<tr><td style="border-top:1px solid ${RULE};padding:24px 0 0;font-family:${SANS};font-size:12px;line-height:1.7;color:${MUTED};">${escape(site.person)}<br>Creative Direction, Art Direction and 3D</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    `${site.name}`,
    "",
    `A private invitation from ${site.person}`,
    "",
    message.trim(),
    "",
    `Your access code: ${code}`,
    `Enter the code at ${enter}. It is personal to you and valid until ${longDate(expires)}.`,
    "",
    site.person,
    "Creative Direction, Art Direction and 3D",
  ].join("\n");

  return { html, text };
}

export function previewHtml(letter: Letter): string {
  return renderInvite(letter, `data:image/jpeg;base64,${INVITE_JPEG}`).html;
}

export async function sendInvite(to: string, letter: Letter): Promise<void> {
  const { html, text } = renderInvite(letter);
  const dir = previewDir();
  if (dir) {
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, `${to.replace(/[^a-z0-9@.]/gi, "_")}.html`), previewHtml(letter));
    return;
  }
  const cfg = smtp();
  if (!cfg) throw new Error("Email is not configured");
  const transport = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    auth: { user: cfg.user, pass: cfg.pass },
  });
  await transport.sendMail({
    from: { name: site.person, address: cfg.user },
    replyTo: cfg.user,
    to,
    subject: SUBJECT,
    text,
    html,
    attachments: [{ filename: "fermi-skarpes.jpg", content: Buffer.from(INVITE_JPEG, "base64"), cid: "invitation-image", contentType: "image/jpeg" }],
  });
}
