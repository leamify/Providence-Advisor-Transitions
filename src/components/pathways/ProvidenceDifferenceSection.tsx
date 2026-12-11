import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const DIFFERENCE_PILLARS = [
  {
    number: "01",
    label: "LIQUIDITY",
    description:
      "Create financial flexibility through a capital investment in the business already built.",
  },
  {
    number: "02",
    label: "CONTINUITY",
    description:
      "Continue serving clients and building the business with an aligned transition partner.",
  },
  {
    number: "03",
    label: "ECONOMICS",
    description: "Above street-level compensation on eligible new FIA sales.",
  },
  {
    number: "04",
    label: "FLEXIBILITY",
    description:
      "Design a transition that supports personal liquidity, growth and long-term plans.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    producer: "Often designed around a full exit",
    providence: "Invest, partner, or plan a full exit.",
  },
  {
    producer: "Retirement or succession emphasis",
    providence: "Liquidity and growth, with retirement options.",
  },
  {
    producer: "Ongoing production terms vary",
    providence: "Above street-level.",
  },
  {
    producer: "Flexible timing and transition pathways",
    providence: "Flexible, phased continuity.",
  },
] as const;

export function ProvidenceDifferenceSection() {
  return (
    <>
      <section className="border-t border-border/60 bg-surface-container-low py-16 md:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="PROPOSED SECTION — PENDING PROVIDENCE APPROVAL"
              title="The Providence Difference"
            />
            <p className="max-w-[360px] font-sans text-[14px] leading-[1.6] text-slate">
              Proposed section for client review and approval before
              publication; based on confidential discussion draft.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENCE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border border-gold/60 bg-pure-white p-6"
              >
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-serif text-[22px] font-normal text-navy">
                    {pillar.number}
                  </span>
                  <span className="h-px w-8 bg-gold" aria-hidden="true" />
                </div>
                <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                  {pillar.label}
                </p>
                <p className="mt-2 font-sans text-[14px] leading-[1.6] text-slate md:text-[15px]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-hidden border border-border bg-pure-white">
            <div className="grid grid-cols-1 border-b border-border bg-warm-white md:grid-cols-2">
              <div className="px-6 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate md:border-r md:border-border">
                RETIREMENT-ORIENTED MODELS
              </div>
              <div className="px-6 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                PROVIDENCE
              </div>
            </div>

            <div className="divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.producer}
                  className="grid grid-cols-1 md:grid-cols-2"
                >
                  <div className="px-6 py-4 font-sans text-[15px] text-slate md:border-r md:border-border">
                    {row.producer}
                  </div>
                  <div className="px-6 py-4 font-sans text-[15px] font-semibold text-navy">
                    {row.providence}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border/60 bg-warm-white py-14 md:py-16">
        <Container>
          <div className="mx-auto max-w-[540px] text-center">
            <h2 className="font-serif text-[28px] font-bold leading-[1.25] text-navy md:text-[32px]">
              The right conversation starts with your objectives.
            </h2>
            <p className="mt-3 font-sans text-[15px] text-slate">
              No obligation. Completely confidential.
            </p>
            <div className="mt-7">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-7 py-4"
              >
                Schedule a Confidential Conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
