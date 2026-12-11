"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const DIRECT_CONTACT_FIELDS = [
  {
    label: "BUSINESS EMAIL",
    value: "[Business email to be supplied.]",
  },
  {
    label: "TELEPHONE",
    value: "[Business telephone to be supplied.]",
  },
  {
    label: "OFFICE ADDRESS",
    value: "[Business address to be supplied.]",
  },
  {
    label: "CONTACT PERSON",
    value: "[Contact information to be supplied.]",
  },
] as const;

export function ContactSections() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Section 2: Scheduling */}
      <section
        id="schedule"
        className="border-t border-border/60 bg-warm-white py-16 md:py-20 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A CONVERSATION, ON YOUR TERMS"
                title={
                  <>
                    Let&rsquo;s begin with
                    <br />a conversation.
                  </>
                }
                description="Start with a conversation about the business you've built and what you may want to explore next."
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-col items-center justify-center border border-gold/60 bg-pure-white px-6 py-12 text-center md:py-16">
                <Calendar
                  className="h-6 w-6 text-gold"
                  aria-hidden="true"
                />
                <p className="mt-4 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-navy">
                  CONFIDENTIAL CONSULTATION SCHEDULING
                </p>
                <p className="mt-2 font-sans text-[14px] text-slate">
                  [Calendly booking integration to be configured.]
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Inquiry Form + Direct Details */}
      <section
        id="inquiry"
        className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="SEND AN INQUIRY"
                title="Tell us how to reach you."
              />

              <div className="mt-8 border border-border bg-warm-white p-6 md:p-8">
                {submitted ? (
                  <div className="py-6">
                    <p className="font-serif text-[20px] font-bold text-navy">
                      Thank you for your inquiry.
                    </p>
                    <p className="mt-2 font-sans text-[15px] leading-[1.6] text-slate">
                      Your message has been recorded for preview. Final
                      submission routing is pending client configuration.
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
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-sans text-[13px] font-semibold text-navy"
                      >
                        Name{" "}
                        <span className="font-normal text-slate">
                          (Required)
                        </span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-pure-white px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-sans text-[13px] font-semibold text-navy"
                      >
                        Business Email{" "}
                        <span className="font-normal text-slate">
                          (Required)
                        </span>
                      </label>
                      <div className="relative mt-1.5">
                        <Mail
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate/60"
                          aria-hidden="true"
                        />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="name@firm.com"
                          className="w-full rounded-[2px] border border-border bg-pure-white py-3 pl-10 pr-4 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-sans text-[13px] font-semibold text-navy"
                      >
                        Telephone{" "}
                        <span className="font-normal text-slate">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="Direct telephone number"
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-pure-white px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-sans text-[13px] font-semibold text-navy"
                      >
                        Message / Reason for Enquiry{" "}
                        <span className="font-normal text-slate">
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Share high-level context or preferred times for a conversation"
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-pure-white px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:outline-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full text-[12px] tracking-[0.08em]"
                    >
                      Submit Inquiry
                    </Button>

                    <p className="font-sans text-[12px] leading-[1.5] text-slate/80">
                      [Client-approved form privacy and submission information
                      to be supplied.]
                    </p>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-20">
              <div className="border border-border bg-warm-white p-7 md:p-8">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                  DIRECT DETAILS
                </p>
                <h3 className="mt-2 border-b border-border pb-4 font-serif text-[22px] font-bold text-navy">
                  Contact Information
                </h3>

                <div className="mt-5 space-y-5">
                  {DIRECT_CONTACT_FIELDS.map((field) => (
                    <div key={field.label}>
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-slate">
                        {field.label}
                      </p>
                      <p className="mt-1 font-sans text-[14px] text-slate">
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 4: Privacy & Discretion */}
      <section className="border-t border-border/60 bg-warm-white py-14 md:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="PRIVACY & DISCRETION"
                title={
                  <>
                    A considered approach
                    <br />
                    to your information.
                  </>
                }
              />
            </div>

            <div className="lg:col-span-7">
              <p className="font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
                [Client-approved privacy and confidentiality statement to be
                supplied.]
              </p>
              <Link
                href="/privacy-policy"
                className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-navy transition-colors hover:text-gold"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
