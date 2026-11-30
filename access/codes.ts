// Access codes and session tokens, signed with DOVNEON_SECRET.
// Pure Web Crypto so it runs in Proxy, Server Functions and node --test alike.

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // Crockford base32
const EPOCH = Date.UTC(2020, 0, 1);
const DAY = 86_400_000;
const enc = new TextEncoder();

export type Role = "guest" | "owner";
export type Session = { role: Role; code: string; exp: number };

async function key(secret: string): Promise<CryptoKey> {
  if (secret.length < 32) throw new Error("DOVNEON_SECRET must be at least 32 characters");
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function mac(secret: string, purpose: string, data: Uint8Array | string): Promise<Uint8Array> {
  const body = typeof data === "string" ? enc.encode(data) : data;
  const msg = new Uint8Array(purpose.length + 1 + body.length);
  msg.set(enc.encode(purpose + "|"));
  msg.set(body, purpose.length + 1);
  return new Uint8Array(await crypto.subtle.sign("HMAC", await key(secret), msg));
}

function same(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function base32(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  return out;
}

function unbase32(text: string): Uint8Array | null {
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of text) {
    const i = ALPHABET.indexOf(ch);
    if (i < 0) return null;
    value = (value << 5) | i;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

/** Uppercases, drops spaces and dashes, and maps the look-alikes O, I and L. */
export function normalise(code: string): string {
  return code.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
}

export function format(code: string): string {
  return normalise(code).match(/.{1,4}/g)?.join("-") ?? "";
}

/**
 * A 16-character code: expiry day (2 bytes), random id (2 bytes) and a 48-bit signature.
 * Nothing is stored. Rotating DOVNEON_SECRET voids every code, DOVNEON_REVOKED voids single ones.
 */
export async function issueCode(secret: string, validDays: number, now = Date.now()): Promise<{ code: string; expires: Date }> {
  const day = Math.floor((now - EPOCH) / DAY) + Math.max(1, Math.round(validDays));
  const head = new Uint8Array(4);
  new DataView(head.buffer).setUint16(0, day);
  crypto.getRandomValues(head.subarray(2));
  const sig = (await mac(secret, "code", head)).subarray(0, 6);
  const bytes = new Uint8Array(10);
  bytes.set(head);
  bytes.set(sig, 4);
  return { code: format(base32(bytes)), expires: new Date(EPOCH + day * DAY) };
}

export function revoked(code: string, list = ""): boolean {
  const n = normalise(code);
  return list.split(/[\s,]+/).some((c) => c && normalise(c) === n);
}

/** Returns the code's expiry time, or null if the code is invalid, expired or revoked. */
export async function checkCode(secret: string, input: string, revokedList = "", now = Date.now()): Promise<number | null> {
  const code = normalise(input);
  if (code.length !== 16) return null;
  const bytes = unbase32(code);
  if (!bytes || bytes.length !== 10) return null;
  const head = bytes.subarray(0, 4);
  const expected = (await mac(secret, "code", head)).subarray(0, 6);
  if (!same(expected, bytes.subarray(4))) return null;
  const exp = EPOCH + new DataView(head.buffer, head.byteOffset).getUint16(0) * DAY;
  if (exp <= now || revoked(code, revokedList)) return null;
  return exp;
}

export async function sameSecret(secret: string, a: string, b: string): Promise<boolean> {
  return same(await mac(secret, "owner", a), await mac(secret, "owner", b));
}

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function unb64url(text: string): Uint8Array {
  const s = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

export async function signSession(secret: string, session: Session): Promise<string> {
  const body = enc.encode(JSON.stringify(session));
  return `${b64url(body)}.${b64url(await mac(secret, "session", body))}`;
}

export async function readSession(secret: string, token = "", revokedList = "", now = Date.now()): Promise<Session | null> {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const raw = unb64url(body);
    if (!same(await mac(secret, "session", raw), unb64url(sig))) return null;
    const s = JSON.parse(new TextDecoder().decode(raw)) as Session;
    if (s.exp <= now) return null;
    if (s.role === "guest" && revoked(s.code, revokedList)) return null;
    return s.role === "guest" || s.role === "owner" ? s : null;
  } catch {
    return null;
  }
}
