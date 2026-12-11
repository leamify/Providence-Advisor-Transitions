import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  SESSION_COOKIE_NAME,
  getAuthConfig,
  isProductionAuthEnforced,
  verifySessionToken,
} from "@/lib/auth";

const PUBLIC_AUTH_ROUTES = new Set([
  "/access",
  "/api/auth/login",
  "/api/auth/logout",
]);

function withNoIndex(response: NextResponse): NextResponse {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

function failClosedResponse(pathname: string): NextResponse {
  if (pathname.startsWith("/api/")) {
    return withNoIndex(
      NextResponse.json(
        { error: "Site access is temporarily unavailable." },
        { status: 503 },
      ),
    );
  }

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Service Unavailable | Providence Advisor Transitions</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; background: #F7F6F2; color: #092A40; margin: 0; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
      .card { background: #FFFFFF; border: 1px solid #D9D4C7; padding: 32px; max-width: 440px; }
      h1 { font-family: Georgia, serif; font-size: 22px; margin: 0 0 12px; }
      p { color: #344454; font-size: 15px; line-height: 1.6; margin: 0; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Access Configuration Required</h1>
      <p>This protected preview site is unavailable because authentication environment variables are not configured.</p>
    </div>
  </body>
</html>`;

  return withNoIndex(
    new NextResponse(html, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    }),
  );
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!isProductionAuthEnforced()) {
    return withNoIndex(NextResponse.next());
  }

  const authConfig = getAuthConfig();
  if (!authConfig) {
    return failClosedResponse(pathname);
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isAuthenticated = verifySessionToken(sessionToken, authConfig);

  if (pathname === "/access") {
    if (isAuthenticated) {
      return withNoIndex(NextResponse.redirect(new URL("/", request.url)));
    }
    return withNoIndex(NextResponse.next());
  }

  if (PUBLIC_AUTH_ROUTES.has(pathname)) {
    return withNoIndex(NextResponse.next());
  }

  if (isAuthenticated) {
    return withNoIndex(NextResponse.next());
  }

  if (pathname.startsWith("/api/")) {
    return withNoIndex(
      NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    );
  }

  const accessUrl = new URL("/access", request.url);
  const requestedTarget = `${pathname}${search}`;
  if (requestedTarget && requestedTarget !== "/") {
    accessUrl.searchParams.set("next", requestedTarget);
  }

  return withNoIndex(NextResponse.redirect(accessUrl));
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|icon\\.svg|favicon\\.ico|brand/).*)",
  ],
};
