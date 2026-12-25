"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { trackConversionEvent } from "@/lib/analytics";
import { isValidEmail } from "@/lib/web3forms";
import { submitFormToWeb3Forms } from "@/lib/web3forms-client";

const PATHWAY_LABELS: Record<string, string> = {
  "invest-grow": "Invest & Grow",
  "partner-transition": "Partner & Transition",
  "retire-terms": "Retire on Your Terms",
};

const PATHWAY_DEFAULT_OBJECTIVES: Record<string, string> = {
  "invest-grow": "Reinvest and grow",
  "partner-transition": "Plan succession",
  "retire-terms": "Prepare for retirement",
};

const ACCOUNT_VALUE_OPTIONS = [
  "Prefer to discuss",
  "Under $5M",
  "$5M to under $15M",
  "$15M to under $30M",
  "$30M to under $50M",
  "$50M or more",
] as const;

const ACTIVE_CONTRACTS_OPTIONS = [
  "Prefer to discuss",
  "Under 50",
  "50\u201399",
  "100\u2013249",
  "250\u2013499",
  "500 or more",
] as const;

const ANNUAL_PRODUCTION_OPTIONS = [
  "Prefer to discuss",
  "Under $1M",
  "$1M to under $3M",
  "$3M to under $5M",
  "$5M to under $10M",
  "$10M or more",
] as const;

const EXPERIENCE_OPTIONS = [
  "Prefer to discuss",
  "Under 5 years",
  "5\u20139",
  "10\u201319",
  "20\u201329",
  "30 or more",
] as const;

const TIMELINE_OPTIONS = [
  "Prefer to discuss",
  "Within 2 years",
  "Over 2 through 5 years",
  "More than 5 years",
  "No current plans",
  "Unsure",
] as const;

const OBJECTIVE_OPTIONS = [
  "Reinvest and grow",
  "Access capital",
  "Explore ongoing income",
  "Reduce workload",
  "Plan succession",
  "Prepare for retirement",
  "Understand potential value",
] as const;

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
  "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
] as const;

const INPUT_CLASS =
  "mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none";

export function AssessmentForm() {
  const searchParams = useSearchParams();
  const pathwayParam = searchParams.get("pathway") ?? "";

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const stateRef = useRef<HTMLSelectElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [telephone, setTelephone] = useState("");
  const [pathwayInterest, setPathwayInterest] = useState(
    PATHWAY_LABELS[pathwayParam] ?? "",
  );
  const [inForceValue, setInForceValue] = useState("Prefer to discuss");
  const [activeContracts, setActiveContracts] = useState("Prefer to discuss");
  const [annualProduction, setAnnualProduction] = useState("Prefer to discuss");
  const [industryExperience, setIndustryExperience] =
    useState("Prefer to discuss");
  const [principalCarriers, setPrincipalCarriers] = useState("");
  const [retirementTimeline, setRetirementTimeline] =
    useState("Prefer to discuss");
  const [objectives, setObjectives] = useState<string[]>(() => {
    const def = PATHWAY_DEFAULT_OBJECTIVES[pathwayParam];
    return def ? [def] : [];
  });
  const [botcheck, setBotcheck] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleObjective = (objective: string) => {
    setObjectives((prev) =>
      prev.includes(objective)
        ? prev.filter((item) => item !== objective)
        : [...prev, objective],
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitError(null);
    const errors: Record<string, string> = {};

    if (!name.trim()) {
      errors.name = "Please enter your name.";
    }
    if (!isValidEmail(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!stateValue.trim()) {
      errors.state = "Please select your state.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      else if (errors.state) stateRef.current?.focus();
      return;
    }

    if (botcheck.trim().length > 0) {
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const result = await submitFormToWeb3Forms(
      "Providence Advisor Transitions — Complimentary Assessment Request",
      {
        form_type: "Complimentary Preliminary Assessment",
        name: name.trim(),
        email: email.trim(),
        state: stateValue.trim(),
        telephone: telephone.trim() || "Not provided",
        pathway_interest: pathwayInterest.trim() || "Not specified",
        in_force_fia_account_value: inForceValue || "Prefer to discuss",
        active_contracts: activeContracts || "Prefer to discuss",
        average_annual_fia_production: annualProduction || "Prefer to discuss",
        industry_experience: industryExperience || "Prefer to discuss",
        principal_carriers: principalCarriers.trim() || "Not provided",
        retirement_timeline: retirementTimeline || "Prefer to discuss",
        objectives:
          objectives.length > 0 ? objectives.join(", ") : "None selected",
      },
    );

    if (!result.ok) {
      setSubmitError(
        result.error ??
          "We couldn\u2019t send your request. Please try again or use the contact details below.",
      );
      setSubmitting(false);
      return;
    }

    setSubmitted(true);
    setSubmitting(false);
    trackConversionEvent("assessment_completed");
  };

  if (submitted) {
    return (
      <div className="border border-gold/60 bg-pure-white p-7 md:p-9">
        <p className="font-serif text-[22px] font-bold text-navy">
          Assessment Request Received
        </p>
        <p className="mt-3 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
          Thank you. We&rsquo;ve received your request. A member of our team
          will review your answers and follow up. If you&rsquo;d like to choose
          a time now, you can schedule a confidential conversation.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            href="#schedule"
            variant="primary"
            size="md"
            className="w-full sm:w-auto text-[12px] tracking-[0.08em]"
          >
            Schedule a Confidential Conversation
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="w-full sm:w-auto border-navy/40"
            onClick={() => setSubmitted(false)}
          >
            Submit another assessment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-border bg-pure-white p-6 md:p-9">
      <div className="mb-6 border border-gold/70 border-l-4 border-l-gold bg-warm-white p-5">
        <p className="font-serif text-[16px] font-bold text-navy">
          Your clients&rsquo; privacy matters.
        </p>
        <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-slate">
          Please provide only general information about your practice. Do not
          submit client names, individual policy details, financial statements
          or other confidential client information through this website.
        </p>
      </div>

      <p className="border-l-2 border-gold pl-4 font-sans text-[14px] leading-[1.6] text-slate">
        Estimates are fine. Please use broad ranges only and leave out all
        client and policy details. We&rsquo;ll use your answers to prepare for
        a confidential discussion.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
        <input
          type="text"
          name="botcheck"
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="assessment-name"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Name <span className="font-normal text-slate">(Required)</span>
            </label>
            <input
              ref={nameRef}
              id="assessment-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              placeholder="Your full name"
              className={INPUT_CLASS}
            />
            {fieldErrors.name ? (
              <p role="alert" className="mt-1.5 font-sans text-[13px] text-navy">
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="assessment-email"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Preferred Email{" "}
              <span className="font-normal text-slate">(Required)</span>
            </label>
            <input
              ref={emailRef}
              id="assessment-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              placeholder="name@firm.com"
              className={INPUT_CLASS}
            />
            {fieldErrors.email ? (
              <p role="alert" className="mt-1.5 font-sans text-[13px] text-navy">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="assessment-state"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              State <span className="font-normal text-slate">(Required)</span>
            </label>
            <select
              ref={stateRef}
              id="assessment-state"
              name="state"
              required
              value={stateValue}
              onChange={(e) => setStateValue(e.target.value)}
              aria-invalid={Boolean(fieldErrors.state)}
              className={INPUT_CLASS}
            >
              <option value="">Select state</option>
              {US_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {fieldErrors.state ? (
              <p role="alert" className="mt-1.5 font-sans text-[13px] text-navy">
                {fieldErrors.state}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="assessment-telephone"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Telephone{" "}
              <span className="font-normal text-slate">(Optional)</span>
            </label>
            <input
              id="assessment-telephone"
              name="telephone"
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="Direct telephone number"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="assessment-pathway"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Pathway Interest{" "}
              <span className="font-normal text-slate">(Optional)</span>
            </label>
            <select
              id="assessment-pathway"
              name="pathwayInterest"
              value={pathwayInterest}
              onChange={(e) => setPathwayInterest(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">Unsure / Exploring options</option>
              <option value="Invest & Grow">Invest &amp; Grow</option>
              <option value="Partner & Transition">
                Partner &amp; Transition
              </option>
              <option value="Retire on Your Terms">
                Retire on Your Terms
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="assessment-value"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              In-force FIA account value
            </label>
            <select
              id="assessment-value"
              name="inForceValue"
              value={inForceValue}
              onChange={(e) => setInForceValue(e.target.value)}
              className={INPUT_CLASS}
            >
              {ACCOUNT_VALUE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="assessment-contracts"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Active contracts
            </label>
            <select
              id="assessment-contracts"
              name="activeContracts"
              value={activeContracts}
              onChange={(e) => setActiveContracts(e.target.value)}
              className={INPUT_CLASS}
            >
              {ACTIVE_CONTRACTS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="assessment-production"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Average annual FIA production
            </label>
            <select
              id="assessment-production"
              name="annualProduction"
              value={annualProduction}
              onChange={(e) => setAnnualProduction(e.target.value)}
              className={INPUT_CLASS}
            >
              {ANNUAL_PRODUCTION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <p className="mt-1 font-sans text-[12px] text-slate">
              Approximate annual average over the last three years (or years
              active if fewer).
            </p>
          </div>

          <div>
            <label
              htmlFor="assessment-experience"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Industry experience
            </label>
            <select
              id="assessment-experience"
              name="industryExperience"
              value={industryExperience}
              onChange={(e) => setIndustryExperience(e.target.value)}
              className={INPUT_CLASS}
            >
              {EXPERIENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="assessment-timeline"
              className="block font-sans text-[13px] font-semibold text-navy"
            >
              Retirement timeline
            </label>
            <select
              id="assessment-timeline"
              name="retirementTimeline"
              value={retirementTimeline}
              onChange={(e) => setRetirementTimeline(e.target.value)}
              className={INPUT_CLASS}
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="assessment-carriers"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Principal carriers{" "}
            <span className="font-normal text-slate">
              (Optional &mdash; carrier names only)
            </span>
          </label>
          <input
            id="assessment-carriers"
            name="principalCarriers"
            type="text"
            value={principalCarriers}
            onChange={(e) => setPrincipalCarriers(e.target.value)}
            placeholder="e.g., Allianz, Athene, Nationwide"
            className={INPUT_CLASS}
          />
        </div>

        <fieldset>
          <legend className="font-sans text-[13px] font-semibold text-navy">
            Objectives{" "}
            <span className="font-normal text-slate">(Select all that apply)</span>
          </legend>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {OBJECTIVE_OPTIONS.map((objective) => {
              const checked = objectives.includes(objective);
              return (
                <label
                  key={objective}
                  className={`flex items-center gap-2.5 rounded-[2px] border px-3.5 py-2.5 font-sans text-[14px] transition-colors cursor-pointer ${
                    checked
                      ? "border-navy bg-warm-white text-navy font-semibold"
                      : "border-border bg-pure-white text-slate hover:border-navy/40"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleObjective(objective)}
                    className="accent-navy"
                  />
                  <span>{objective}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {submitError ? (
          <p
            role="alert"
            className="border-l-2 border-gold bg-warm-white px-4 py-3 font-sans text-[14px] text-navy"
          >
            {submitError}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-8 disabled:opacity-60"
        >
          {submitting
            ? "Submitting..."
            : "Request My Complimentary Assessment"}
        </Button>
      </form>
    </div>
  );
}
