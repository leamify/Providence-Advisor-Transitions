import { NextResponse } from "next/server";
import { createGuideFormNonce } from "@/lib/guide-token";

export async function GET() {
  const nonce = createGuideFormNonce();
  if (!nonce) {
    return NextResponse.json(
      { error: "Unable to initialize form." },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { nonce },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}
