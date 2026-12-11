import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  getAuthConfig,
  isProductionAuthEnforced,
  sanitizeRedirectPath,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  const authConfig = getAuthConfig();

  if (!authConfig) {
    if (!isProductionAuthEnforced()) {
      return NextResponse.json(
        {
          error:
            "Local development is unrestricted. Configure SITE_PASSWORD_HASH and SESSION_SECRET to test authentication.",
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Site authentication is not configured." },
      { status: 503 },
    );
  }

  let password = "";
  let nextPath: string | undefined;

  try {
    const body = (await request.json()) as {
      password?: unknown;
      next?: unknown;
    };
    if (typeof body.password === "string") {
      password = body.password;
    }
    if (typeof body.next === "string") {
      nextPath = body.next;
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (!verifyPassword(password, authConfig.passwordHash)) {
    return NextResponse.json(
      { error: "Invalid password. Please verify and try again." },
      { status: 401 },
    );
  }

  const token = createSessionToken(authConfig);
  const redirectTo = sanitizeRedirectPath(nextPath);

  const response = NextResponse.json({ ok: true, redirectTo });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProductionAuthEnforced(),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");

  return response;
}
