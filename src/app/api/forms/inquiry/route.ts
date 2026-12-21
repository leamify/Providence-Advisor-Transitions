import { NextResponse } from "next/server";
import {
  isValidEmail,
  parseBoundedJson,
  submitToWeb3Forms,
} from "@/lib/web3forms";

interface InquiryPayload {
  name?: unknown;
  email?: unknown;
  telephone?: unknown;
  voicemailAllowed?: unknown;
  message?: unknown;
  pathwayInterest?: unknown;
  botcheck?: unknown;
}

function asTrimmedString(val: unknown, maxLen = 2000): string {
  return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
}

export async function POST(request: Request) {
  const parsed = await parseBoundedJson<InquiryPayload>(request);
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

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 160);
  const telephone = asTrimmedString(body.telephone, 40);
  const voicemailAllowed = body.voicemailAllowed === "yes" ? "Yes" : "No";
  const message = asTrimmedString(body.message, 2000);
  const pathwayInterest = asTrimmedString(body.pathwayInterest, 80);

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

  const result = await submitToWeb3Forms(
    "Providence Advisor Transitions — Private Inquiry",
    {
      form_type: "Private Inquiry",
      name,
      email,
      telephone: telephone || "Not provided",
      voicemail_permission: voicemailAllowed,
      pathway_interest: pathwayInterest || "Not specified",
      message: message || "No message provided",
    },
  );

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json({ ok: true });
}
