import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AssessmentForm } from "@/components/contact/AssessmentForm";
import { CalendlyScheduler } from "@/components/contact/CalendlyScheduler";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { GuideDownloadForm } from "@/components/contact/GuideDownloadForm";

export function ContactSections() {
  return (
    <>
      {/* 1. Request a Complimentary Assessment */}
      <section
        id="assessment"
        className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="PRELIMINARY ASSESSMENT"
                title="Request a complimentary assessment"
                description="Tell us a little about your FIA business and your goals. We’ll use your answers to prepare for a personal discussion about your options. There’s no charge or obligation to proceed."
              />
            </div>

            <div className="lg:col-span-8">
              <Suspense fallback={null}>
                <AssessmentForm />
              </Suspense>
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
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A CONVERSATION, ON YOUR TERMS"
                title="Schedule a confidential conversation"
                description="If you’d rather talk first, choose a time that works for you. Bring a question about growing your practice, handing over service responsibilities or planning an exit. No documents are needed."
              />
            </div>

            <div className="lg:col-span-7">
              <CalendlyScheduler />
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

              <div className="mt-8">
                <Suspense fallback={null}>
                  <InquiryForm />
                </Suspense>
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

      {/* 4. Gated Complimentary Guide */}
      <section
        id="guide"
        className="border-t border-border/60 bg-pure-white py-16 md:py-20 scroll-mt-20"
      >
        <Container>
          <GuideDownloadForm />
        </Container>
      </section>
    </>
  );
}
