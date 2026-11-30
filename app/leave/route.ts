import { NextResponse, type NextRequest } from "next/server";
import { COOKIE } from "@/access/config";

export function POST(request: NextRequest) {
  const res = NextResponse.redirect(new URL("/enter", request.url), 303);
  res.cookies.delete(COOKIE);
  return res;
}
