import {
  createHash,
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

export const SESSION_COOKIE_NAME = "providence_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const SCRYPT_PREFIX = "scrypt";
const SCRYPT_KEY_LENGTH = 64;
const HEX_REGEX = /^[0-9a-f]+$/i;

interface ParsedScryptHash {
  salt: Buffer;
  hash: Buffer;
}

interface SessionPayload {
  exp: number;
  ver: string;
}

export interface AuthConfig {
  passwordHash: string;
  sessionSecret: string;
}

export function isProductionAuthEnforced(): boolean {
  return process.env.NODE_ENV === "production";
}

export function parseScryptHash(rawHash: string): ParsedScryptHash | null {
  const parts = rawHash.trim().split("$");
  if (parts.length !== 3 || parts[0] !== SCRYPT_PREFIX) {
    return null;
  }

  const [, saltHex, hashHex] = parts;
  if (
    !saltHex ||
    !hashHex ||
    saltHex.length < 32 ||
    saltHex.length % 2 !== 0 ||
    hashHex.length !== SCRYPT_KEY_LENGTH * 2 ||
    !HEX_REGEX.test(saltHex) ||
    !HEX_REGEX.test(hashHex)
  ) {
    return null;
  }

  return {
    salt: Buffer.from(saltHex, "hex"),
    hash: Buffer.from(hashHex, "hex"),
  };
}

export function getAuthConfig(): AuthConfig | null {
  const passwordHash = process.env.SITE_PASSWORD_HASH?.trim() ?? "";
  const sessionSecret = process.env.SESSION_SECRET?.trim() ?? "";

  if (!parseScryptHash(passwordHash)) {
    return null;
  }
  if (sessionSecret.length < 32) {
    return null;
  }

  return { passwordHash, sessionSecret };
}

export function generateScryptHash(password: string): string {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, SCRYPT_KEY_LENGTH);
  return `${SCRYPT_PREFIX}$${salt.toString("hex")}$${derived.toString("hex")}`;
}

export function verifyPassword(
  password: string,
  storedHash: string,
): boolean {
  const parsed = parseScryptHash(storedHash);
  if (!parsed || !password) {
    return false;
  }

  const derived = scryptSync(password, parsed.salt, SCRYPT_KEY_LENGTH);
  if (derived.length !== parsed.hash.length) {
    return false;
  }

  return timingSafeEqual(derived, parsed.hash);
}

export function computeSessionVersion(passwordHash: string): string {
  return createHash("sha256")
    .update(passwordHash.trim())
    .digest("hex")
    .slice(0, 16);
}

function signPayload(encodedPayload: string, sessionSecret: string): string {
  return createHmac("sha256", sessionSecret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(config: AuthConfig): string {
  const payload: SessionPayload = {
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
    ver: computeSessionVersion(config.passwordHash),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );
  const signature = signPayload(encodedPayload, config.sessionSecret);
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined,
  config: AuthConfig,
): boolean {
  if (!token) {
    return false;
  }

  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0 || dotIndex === token.length - 1) {
    return false;
  }

  const encodedPayload = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  const expectedSig = signPayload(encodedPayload, config.sessionSecret);

  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  if (!timingSafeEqual(providedBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;

    if (typeof parsed.exp !== "number" || typeof parsed.ver !== "string") {
      return false;
    }
    if (parsed.exp <= Date.now()) {
      return false;
    }

    const expectedVersion = computeSessionVersion(config.passwordHash);
    const verBuf = Buffer.from(parsed.ver);
    const expectedVerBuf = Buffer.from(expectedVersion);
    if (verBuf.length !== expectedVerBuf.length) {
      return false;
    }
    return timingSafeEqual(verBuf, expectedVerBuf);
  } catch {
    return false;
  }
}

export function sanitizeRedirectPath(rawNext: string | null | undefined): string {
  if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
    return "/";
  }
  if (rawNext.startsWith("/access") || rawNext.startsWith("/api/")) {
    return "/";
  }
  return rawNext;
}
