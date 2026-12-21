import { NextResponse } from "next/server";
import {
  isValidEmail,
  parseBoundedJson,
  submitToWeb3Forms,
} from "@/lib/web3forms";

interface AssessmentPayload {
  name?: unknown;
  email?: unknown;
  state?: unknown;
  telephone?: unknown;
  inForceValue?: unknown;
  activeContracts?: unknown;
  annualProduction?: unknown;
  industryExperience?: unknown;
  principalCarriers?: unknown;
  retirementTimeline?: unknown;
  objectives?: unknown;
  pathwayInterest?: unknown;
  botcheck?: unknown;
}

function asTrimmedString(val: unknown, maxLen = 300): string {
  return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
}

export async function POST(request: Request) {
  const parsed = await parseBoundedJson<AssessmentPayload>(request);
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
  const state = asTrimmedString(body.state, 80);
  const telephone = asTrimmedString(body.telephone, 40);
  const inForceValue = asTrimmedString(body.inForceValue, 80);
  const activeContracts = asTrimmedString(body.activeContracts, 80);
  const annualProduction = asTrimmedString(body.annualProduction, 80);
  const industryExperience = asTrimmedString(body.industryExperience, 80);
  const principalCarriers = asTrimmedString(body.principalCarriers, 240);
  const retirementTimeline = asTrimmedString(body.retirementTimeline, 80);
  const pathwayInterest = asTrimmedString(body.pathwayInterest, 80);

  const objectives = Array.isArray(body.objectives)
    ? body.objectives
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim().slice(0, 80))
        .filter(Boolean)
    : [];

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

  if (!state) {
    return NextResponse.json(
      { error: "Please select or enter your state.", field: "state" },
      { status: 400 },
    );
  }

  const result = await submitToWeb3Forms(
    "Providence Advisor Transitions — Complimentary Assessment Request",
    {
      form_type: "Complimentary Preliminary Assessment",
      name,
      email,
      state,
      telephone: telephone || "Not provided",
      pathway_interest: pathwayInterest || "Not specified",
      in_force_fia_account_value: inForceValue || "Prefer to discuss",
      active_contracts: activeContracts || "Prefer to discuss",
      average_annual_fia_production: annualProduction || "Prefer to discuss",
      industry_experience: industryExperience || "Prefer to discuss",
      principal_carriers: principalCarriers || "Not provided",
      retirement_timeline: retirementTimeline || "Prefer to discuss",
      objectives:
        objectives.length > 0 ? objectives.join(", ") : "None selected",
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
