// Server-only access settings, read from environment variables. See .env.example.

export const COOKIE = "dovneon_access";
export const OWNER_HOURS = 12;

export function secret(): string | null {
  const s = process.env.DOVNEON_SECRET ?? "";
  return s.length >= 32 ? s : null;
}

export function ownerPasscode(): string | null {
  const p = process.env.DOVNEON_OWNER_PASSCODE ?? "";
  return p.length >= 12 ? p : null;
}

export function revokedCodes(): string {
  return process.env.DOVNEON_REVOKED ?? "";
}

export function cookieOptions(exp: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: new Date(exp),
  };
}
