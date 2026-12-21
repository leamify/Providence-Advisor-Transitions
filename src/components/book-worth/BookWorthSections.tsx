import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const VALUATION_FACTORS = [
  {
    number: "01",
    title: "In-force account value",
    description:
      "What is the combined current account value of the contracts under review? That figure describes the book\u2019s size, not its purchase price.",
  },
  {
    number: "02",
    title: "Carriers and products",
    description:
      "Which carriers issued the contracts, and what features or obligations would a service team need to understand?",
  },
  {
    number: "03",
    title: "Contract age and surrender schedules",
    description:
      "When do contract milestones occur, and how should the team plan for questions from clients?",
  },
  {
    number: "04",
    title: "Relationships and retention",
    description:
      "How regularly do you meet with clients? Are relationships spread across many households or concentrated among a few?",
  },
  {
    number: "05",
    title: "Production history",
    description:
      "How has your practice developed, and what role do you want future production to play?",
  },
  {
    number: "06",
    title: "Record quality",
    description:
      "Can current records establish which contracts are active, who services them and what follow-up is pending?",
  },
  {
    number: "07",
    title: "Servicing rights",
    description:
      "What do carrier agreements permit, and where would a change in servicing require approval?",
  },
  {
    number: "08",
    title: "Continuity",
    description:
      "How will you introduce a new team and make sure clients know whom to contact?",
  },
] as const;

export function BookWorthSections() {
  return (
    <>
      {/* Eight Factors We Consider */}
      <section className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="FACTORS TO CONSIDER"
            title="Eight factors we consider"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUATION_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="border border-border bg-pure-white p-6"
              >
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-serif text-[20px] font-normal text-navy">
                    {factor.number}
                  </span>
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-[17px] font-bold leading-[1.35] text-navy">
                  {factor.title}
                </h3>
                <p className="mt-2.5 font-sans text-[14px] leading-[1.6] text-slate md:text-[15px]">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Two Hypothetical Books */}
      <section className="border-t border-border/60 bg-pure-white py-16 md:py-20">
        <Container>
          <div className="border border-gold/60 bg-warm-white p-7 md:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="ILLUSTRATION"
                  title="Two books. Same account value. Different opportunities."
                />
              </div>
              <div className="lg:col-span-7">
                <p className="font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                  Two hypothetical advisors each have $30 million in in-force
                  account value. One has a mix of incomplete records and
                  unresolved servicing questions. The other has current records
                  and a plan for joint introductions. The review needed, timing
                  and terms may differ, even though the totals match.
                </p>
                <p className="mt-4 font-sans text-[13px] leading-[1.5] text-slate/80">
                  Illustration only. Neither a price nor a minimum book size is
                  implied.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Start With a Complimentary Assessment */}
      <section className="border-t border-border/60 bg-navy py-16 text-pure-white md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                PRELIMINARY ASSESSMENT
              </p>
              <h2 className="mt-3 font-serif text-[28px] font-bold leading-[1.24] text-pure-white md:text-[34px]">
                Start with a complimentary assessment.
              </h2>
              <p className="mt-3 font-sans text-[15px] font-semibold text-gold-tint">
                Confidential. No obligation. No client records needed.
              </p>
              <p className="mt-4 font-sans text-[15px] leading-[1.65] text-pure-white/85 md:text-[16px]">
                Share a few broad details about your practice and priorities. A
                member of our team will review your answers and discuss which
                partnership options may fit, what needs clarification and
                whether a detailed valuation would be useful.
              </p>
              <p className="mt-3 font-sans text-[15px] leading-[1.65] text-pure-white/85 md:text-[16px]">
                You won&rsquo;t receive an automated price. If we decide
                together to proceed, we&rsquo;ll sign a mutual NDA before
                requesting detailed records.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Button
                href="/contact#assessment"
                variant="gold"
                size="lg"
                className="w-full lg:w-auto text-[12px] tracking-[0.08em]"
              >
                Request My Complimentary Assessment
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
