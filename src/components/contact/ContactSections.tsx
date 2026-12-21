"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ContactSections() {
  const [submitted, setSubmitted] = useState(false);
  const [telephone, setTelephone] = useState("");
  const [voicemailAllowed, setVoicemailAllowed] = useState<"yes" | "no">("no");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* 1. Request a Complimentary Assessment (Phase 1 Structural Section) */}
      <section
        id="assessment"
        className="border-t border-border/60 bg-warm-white py-16 md:py-20 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="PRELIMINARY ASSESSMENT"
                title="Request a complimentary assessment"
                description="Tell us a little about your FIA business and your goals. We’ll use your answers to prepare for a personal discussion about your options. There’s no charge or obligation to proceed."
              />
            </div>

            <div className="lg:col-span-6">
              <div className="border border-gold/60 bg-pure-white p-7 md:p-9">
                <p className="font-sans text-[14px] leading-[1.6] text-slate">
                  Estimates are fine. Please use broad ranges only and leave out
                  all client and policy details. We&rsquo;ll use your answers to
                  prepare for a confidential discussion.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button
                    href="#inquiry"
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto text-[12px] tracking-[0.08em]"
                  >
                    Request My Complimentary Assessment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Schedule a Confidential Conversation */}
      <section
        id="schedule"
        className="border-t border-border/60 bg-pure-white py-16 md:py-20 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A CONVERSATION, ON YOUR TERMS"
                title="Schedule a confidential conversation"
                description="If you’d rather talk first, choose a time that works for you. Bring a question about growing your practice, handing over service responsibilities or planning an exit. No documents are needed."
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-col items-center justify-center border border-gold/60 bg-warm-white px-6 py-12 text-center md:py-16">
                <Calendar
                  className="h-6 w-6 text-gold"
                  aria-hidden="true"
                />
                <p className="mt-4 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-navy">
                  SCHEDULE A CONFIDENTIAL CONVERSATION
                </p>
                <p className="mt-2 font-sans text-[14px] text-slate">
                  Calendly scheduling integration pending client booking URL.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Send a Private Inquiry */}
      <section
        id="inquiry"
        className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="PRIVATE INQUIRY"
                title="Send a private inquiry"
                description="Tell us how you’d prefer to hear from us. If discretion is important, use an email address you check privately and tell us whether we may leave a voicemail."
              />

              <div className="mt-8 border border-border bg-pure-white p-6 md:p-8">
                {submitted ? (
                  <div className="py-6">
                    <p className="font-serif text-[20px] font-bold text-navy">
                      Thanks for getting in touch.
                    </p>
                    <p className="mt-2 font-sans text-[15px] leading-[1.6] text-slate">
                      We&rsquo;ve received your inquiry and will follow up using
                      the contact details you provided.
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
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-sans text-[13px] font-semibold text-navy"
                      >
                        Preferred email{" "}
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
                          className="w-full rounded-[2px] border border-border bg-warm-white/50 py-3 pl-10 pr-4 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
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
                        value={telephone}
                        onChange={(e) => setTelephone(e.target.value)}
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
                        htmlFor="contact-message"
                        className="block font-sans text-[13px] font-semibold text-navy"
                      >
                        Message{" "}
                        <span className="font-normal text-slate">
                          (Optional. What would you like to discuss?)
                        </span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Share high-level context or preferred times for a conversation"
                        className="mt-1.5 w-full rounded-[2px] border border-border bg-warm-white/50 px-4 py-3 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
                      />
                    </div>

                    <p className="border-l-2 border-gold pl-3.5 font-sans text-[13px] leading-[1.55] text-slate">
                      Please leave out client names, policy numbers, statements
                      and other confidential records. We&rsquo;ll agree on a
                      secure exchange after a mutual NDA if detailed information
                      is needed.
                    </p>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full text-[12px] tracking-[0.08em]"
                    >
                      Send My Inquiry
                    </Button>

                    <p className="font-sans text-[13px] text-slate">
                      <Link
                        href="/privacy-policy"
                        className="inline-flex items-center gap-1 font-semibold text-navy underline decoration-gold/70 underline-offset-4 hover:text-gold"
                      >
                        <span>
                          Read our Privacy Policy to learn how we handle your
                          information.
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </p>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-24">
              <div className="border border-border bg-pure-white p-7 md:p-8">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                  DIRECT DETAILS
                </p>
                <h3 className="mt-2 border-b border-border pb-4 font-serif text-[22px] font-bold text-navy">
                  Contact Information
                </h3>
                <p className="mt-4 font-sans text-[14px] leading-[1.6] text-slate">
                  Verified direct contact details (email, telephone, office
                  address, and named recipient) will be added once supplied by
                  Providence.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
