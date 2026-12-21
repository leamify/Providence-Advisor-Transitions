import { NextResponse } from "next/server";
import {
  createGuideDownloadToken,
  verifyGuideFormNonce,
} from "@/lib/guide-token";
import { isValidEmail, parseBoundedJson } from "@/lib/web3forms";

interface GuidePayload {
  name?: unknown;
  email?: unknown;
  botcheck?: unknown;
  nonce?: unknown;
}

function asTrimmedString(val: unknown, maxLen = 160): string {
  return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
}

export async function POST(request: Request) {
  const parsed = await parseBoundedJson<GuidePayload>(request);
  if (!parsed.data) {
    return NextResponse.json(
      { error: parsed.error ?? "Invalid request payload." },
      { status: parsed.status ?? 400 },
    );
  }

  const body = parsed.data;
  if (typeof body.botcheck === "string" && body.botcheck.trim().length > 0) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const nonce = typeof body.nonce === "string" ? body.nonce.trim() : "";
  if (!verifyGuideFormNonce(nonce)) {
    return NextResponse.json(
      {
        error:
          "Your form session has expired or is invalid. Please refresh the page and try again.",
      },
      { status: 403 },
    );
  }

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 160);

  if (!name) {
    return NextResponse.json(
      { error: "Please enter your name.", field: "name" },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address.", field: "email" },
      { status: 400 },
    );
  }

  const token = createGuideDownloadToken();
  if (!token) {
    return NextResponse.json(
      {
        error:
          "We couldn\u2019t prepare the guide download right now. Please try again or use the contact details above.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({
    ok: true,
    downloadUrl: `/api/guide/download?token=${encodeURIComponent(token)}`,
  });
}
