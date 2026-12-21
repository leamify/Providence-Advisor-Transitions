import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { verifyGuideDownloadToken } from "@/lib/guide-token";

const GUIDE_PDF_PATH = path.join(
  process.cwd(),
  "EBook",
  "The_Hidden_Value_of_Your_Annuity_Practice.pdf",
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");

  if (!verifyGuideDownloadToken(token)) {
    return NextResponse.json(
      {
        error:
          "Your download link is invalid or has expired. Please submit the guide form to receive a fresh download link.",
      },
      { status: 403 },
    );
  }

  try {
    const fileBuffer = await readFile(GUIDE_PDF_PATH);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="The_Hidden_Value_of_Your_Annuity_Practice.pdf"',
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "The guide file is currently unavailable." },
      { status: 500 },
    );
  }
}
