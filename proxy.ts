import { NextResponse, type NextRequest } from "next/server";
import { readSession } from "@/access/codes";
import { COOKIE, revokedCodes, secret } from "@/access/config";

// The whole site, its images included, is private. Only the entrance is public.
const PUBLIC = ["/enter", "/robots.txt", "/icon.svg", "/favicon.ico"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PUBLIC.includes(pathname)) return NextResponse.next();

  const key = secret();
  const session = key ? await readSession(key, request.cookies.get(COOKIE)?.value, revokedCodes()) : null;

  if (!session) {
    const url = new URL("/enter", request.url);
    if (pathname !== "/") url.searchParams.set("next", pathname);
    const res = NextResponse.redirect(url);
    if (request.cookies.has(COOKIE)) res.cookies.delete(COOKIE);
    return res;
  }
  if (pathname.startsWith("/invite") && session.role !== "owner") {
    return NextResponse.redirect(new URL("/", request.url));
  }
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/webpack-hmr).*)"],
};
