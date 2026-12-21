import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const GUIDE_DOWNLOAD_TTL_MS = 1000 * 60 * 30; // 30 minutes
const GUIDE_NONCE_TTL_MS = 1000 * 60 * 60 * 2; // 2 hours
const DEV_FALLBACK_SECRET = randomBytes(32).toString("hex");

function getGuideSecret(): string | null {
  const configured = process.env.SESSION_SECRET?.trim() ?? "";
  if (configured.length >= 32) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    return null;
  }
  return DEV_FALLBACK_SECRET;
}

function createSignedToken(
  purpose: "guide_download" | "guide_form_nonce",
  ttlMs: number,
): string | null {
  const secret = getGuideSecret();
  if (!secret) {
    return null;
  }

  const exp = Date.now() + ttlMs;
  const payload = Buffer.from(JSON.stringify({ purpose, exp })).toString(
    "base64url",
  );
  const sig = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySignedToken(
  token: string | null,
  expectedPurpose: "guide_download" | "guide_form_nonce",
): boolean {
  const secret = getGuideSecret();
  if (!token || !secret) {
    return false;
  }

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx === token.length - 1) {
    return false;
  }

  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) {
    return false;
  }
  if (!timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { purpose?: unknown; exp?: unknown };
    return (
      parsed.purpose === expectedPurpose &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export function createGuideDownloadToken(): string | null {
  return createSignedToken("guide_download", GUIDE_DOWNLOAD_TTL_MS);
}

export function verifyGuideDownloadToken(token: string | null): boolean {
  return verifySignedToken(token, "guide_download");
}

export function createGuideFormNonce(): string | null {
  return createSignedToken("guide_form_nonce", GUIDE_NONCE_TTL_MS);
}

export function verifyGuideFormNonce(nonce: string | null): boolean {
  return verifySignedToken(nonce, "guide_form_nonce");
}
