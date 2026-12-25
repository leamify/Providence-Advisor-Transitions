"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trackConversionEvent } from "@/lib/analytics";
import { isValidEmail } from "@/lib/web3forms";
import { submitFormToWeb3Forms } from "@/lib/web3forms-client";

const PATHWAY_LABELS: Record<string, string> = {
  "invest-grow": "Invest & Grow",
  "partner-transition": "Partner & Transition",
  "retire-terms": "Retire on Your Terms",
};

export function InquiryForm() {
  const searchParams = useSearchParams();
  const pathwayParam = searchParams.get("pathway") ?? "";

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [voicemailAllowed, setVoicemailAllowed] = useState<"yes" | "no">("no");
  const [pathwayInterest, setPathwayInterest] = useState(
    PATHWAY_LABELS[pathwayParam] ?? "",
  );
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      return;
    }

    if (botcheck.trim().length > 0) {
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const result = await submitFormToWeb3Forms(
      "Providence Advisor Transitions — Private Inquiry",
      {
        form_type: "Private Inquiry",
        name: name.trim(),
        email: email.trim(),
        telephone: telephone.trim() || "Not provided",
        voicemail_permission: voicemailAllowed === "yes" ? "Yes" : "No",
        pathway_interest: pathwayInterest.trim() || "Not specified",
        message: message.trim() || "No message provided",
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
    trackConversionEvent("private_inquiry_submitted");
  };

  if (submitted) {
    return (
      <div className="border border-border bg-pure-white p-6 md:p-8">
        <p className="font-serif text-[20px] font-bold text-navy">
          Thanks for getting in touch.
        </p>
        <p className="mt-2 font-sans text-[15px] leading-[1.6] text-slate">
          We&rsquo;ve received your inquiry and will follow up using the contact
          details you provided.
        </p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="mt-6 border-navy/40"
          onClick={() => setSubmitted(false)}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="border border-border bg-pure-white p-6 md:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
        <div>
          <label
            htmlFor="inquiry-name"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Name <span className="font-normal text-slate">(Required)</span>
          </label>
          <input
            ref={nameRef}
            id="inquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
          />
          {fieldErrors.name ? (
            <p role="alert" className="mt-1.5 font-sans text-[13px] text-navy">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Preferred email{" "}
            <span className="font-normal text-slate">(Required)</span>
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate/60"
              aria-hidden="true"
            />
            <input
              ref={emailRef}
              id="inquiry-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              placeholder="name@firm.com"
              className="w-full rounded-[2px] border border-border bg-warm-white/50 py-3 pl-10 pr-4 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
            />
          </div>
          {fieldErrors.email ? (
            <p role="alert" className="mt-1.5 font-sans text-[13px] text-navy">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Telephone{" "}
            <span className="font-normal text-slate">(Optional)</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            value={telephone}
            onChange={(e) => {
              const nextVal = e.target.value;
              setTelephone(nextVal);
              if (!nextVal.trim()) {
                setVoicemailAllowed("no");
              }
            }}
            placeholder="Direct telephone number"
            className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
          />
        </div>

        <div>
          <p className="font-sans text-[13px] font-semibold text-navy">
            May we leave a voicemail?
          </p>
          <p className="mt-0.5 font-sans text-[12px] text-slate">
            Yes or no. We&rsquo;ll assume no unless you select yes.
          </p>
          <div className="mt-2 flex items-center gap-6">
            <label className="inline-flex items-center gap-2 font-sans text-[14px] text-navy cursor-pointer">
              <input
                type="radio"
                name="voicemail"
                value="no"
                checked={voicemailAllowed === "no"}
                onChange={() => setVoicemailAllowed("no")}
                className="accent-navy"
              />
              <span>No</span>
            </label>
            <label className="inline-flex items-center gap-2 font-sans text-[14px] text-navy cursor-pointer">
              <input
                type="radio"
                name="voicemail"
                value="yes"
                checked={voicemailAllowed === "yes"}
                onChange={() => setVoicemailAllowed("yes")}
                className="accent-navy"
              />
              <span>Yes</span>
            </label>
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry-pathway"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Pathway interest{" "}
            <span className="font-normal text-slate">(Optional)</span>
          </label>
          <select
            id="inquiry-pathway"
            name="pathwayInterest"
            value={pathwayInterest}
            onChange={(e) => setPathwayInterest(e.target.value)}
            className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy focus:border-navy focus:bg-pure-white focus:outline-none"
          >
            <option value="">General inquiry / Exploring options</option>
            <option value="Invest & Grow">Invest &amp; Grow</option>
            <option value="Partner & Transition">
              Partner &amp; Transition
            </option>
            <option value="Retire on Your Terms">Retire on Your Terms</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-message"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Message{" "}
            <span className="font-normal text-slate">
              (Optional. What would you like to discuss?)
            </span>
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share high-level context or preferred times for a conversation"
            className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
          />
        </div>

        <p className="border-l-2 border-gold pl-3.5 font-sans text-[13px] leading-[1.55] text-slate">
          Please leave out client names, policy numbers, statements and other
          confidential records. We&rsquo;ll agree on a secure exchange after a
          mutual NDA if detailed information is needed.
        </p>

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
          className="w-full text-[12px] tracking-[0.08em] disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send My Inquiry"}
        </Button>

        <p className="font-sans text-[13px] text-slate">
          <Link
            href="/privacy-policy"
            className="inline-flex items-center gap-1 font-semibold text-navy underline decoration-gold/70 underline-offset-4 hover:text-gold"
          >
            <span>
              Read our Privacy Policy to learn how we handle your information.
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </p>
      </form>
    </div>
  );
}
