"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trackConversionEvent } from "@/lib/analytics";
import { isValidEmail } from "@/lib/web3forms";
import { submitFormToWeb3Forms } from "@/lib/web3forms-client";

export function GuideDownloadForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [formNonce, setFormNonce] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/forms/guide/nonce", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { nonce?: string } | null) => {
        if (active && data?.nonce) {
          setFormNonce(data.nonce);
        }
      })
      .catch(() => {
        // Handled cleanly on submit if nonce could not be loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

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

    const web3Result = await submitFormToWeb3Forms(
      "Providence Advisor Transitions — Complimentary Guide Request",
      {
        form_type: "Complimentary Guide Download",
        guide_title: "The Hidden Value of Your Annuity Practice",
        name: name.trim(),
        email: email.trim(),
        telephone: telephone.trim() || "Not provided",
      },
    );

    if (!web3Result.ok) {
      setSubmitError(
        web3Result.error ??
          "We couldn\u2019t send your request. Please try again or use the contact details below.",
      );
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/forms/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, botcheck, nonce: formNonce }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        downloadUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.downloadUrl) {
        setSubmitError(
          data.error ??
            "We couldn\u2019t send your request. Please try again or use the contact details below.",
        );
        setSubmitting(false);
        return;
      }

      setDownloadUrl(data.downloadUrl);
      setSubmitting(false);
    } catch {
      setSubmitError(
        "We couldn\u2019t send your request. Please try again or use the contact details below.",
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 items-center gap-10 border border-border bg-pure-white p-7 md:p-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="flex aspect-[4/3] flex-col justify-between border border-gold/60 bg-navy p-6 text-pure-white">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              COMPLIMENTARY GUIDE
            </span>
            <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-[20px] font-bold leading-[1.3] text-pure-white">
              The Hidden Value of Your Annuity Practice
            </p>
            <p className="mt-2 font-sans text-[13px] text-pure-white/75">
              Includes a practical checklist and printable worksheet for
              comparing proposals.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
          GET THE COMPLIMENTARY GUIDE
        </p>
        <h2 className="mt-2 font-serif text-[26px] font-bold leading-[1.24] text-navy md:text-[32px]">
          Prefer to explore on your own?
        </h2>
        <p className="mt-3 font-sans text-[15px] leading-[1.6] text-slate">
          Enter your name and email for immediate access to the guide and its
          printable worksheet.
        </p>

        {downloadUrl ? (
          <div className="mt-6 border border-gold/60 bg-warm-white p-6">
            <p className="font-serif text-[19px] font-bold text-navy">
              Your guide is ready.
            </p>
            <p className="mt-2 font-sans text-[15px] leading-[1.6] text-slate">
              Download the PDF and save a copy for your next planning
              conversation.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={downloadUrl}
                onClick={() => trackConversionEvent("guide_downloaded")}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-navy bg-navy px-6 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-pure-white transition-colors hover:bg-navy-soft"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download the PDF</span>
              </a>
              <Link
                href="#schedule"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold text-navy hover:text-gold"
              >
                <span>Schedule a Confidential Conversation</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="guide-name"
                  className="block font-sans text-[13px] font-semibold text-navy"
                >
                  Name{" "}
                  <span className="font-normal text-slate">(Required)</span>
                </label>
                <input
                  ref={nameRef}
                  id="guide-name"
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
                  <p role="alert" className="mt-1 font-sans text-[13px] text-navy">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="guide-email"
                  className="block font-sans text-[13px] font-semibold text-navy"
                >
                  Email{" "}
                  <span className="font-normal text-slate">(Required)</span>
                </label>
                <input
                  ref={emailRef}
                  id="guide-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  placeholder="name@firm.com"
                  className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
                />
                {fieldErrors.email ? (
                  <p role="alert" className="mt-1 font-sans text-[13px] text-navy">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="guide-phone"
                className="block font-sans text-[13px] font-semibold text-navy"
              >
                Telephone{" "}
                <span className="font-normal text-slate">(Optional)</span>
              </label>
              <input
                id="guide-phone"
                name="telephone"
                type="tel"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                placeholder="Direct telephone number"
                className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
              />
            </div>

            {submitError ? (
              <p
                role="alert"
                className="border-l-2 border-gold bg-warm-white px-4 py-3 font-sans text-[14px] text-navy"
              >
                {submitError}
              </p>
            ) : null}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={submitting}
                className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-6 py-3.5 disabled:opacity-60"
              >
                {submitting ? "Preparing Guide..." : "Get the Complimentary Guide"}
              </Button>

              <Link
                href="/privacy-policy"
                className="font-sans text-[13px] font-semibold text-navy underline decoration-gold/70 underline-offset-4 hover:text-gold"
              >
                Privacy Policy
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
