import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, isProductionAuthEnforced } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isProductionAuthEnforced(),
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
