import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const COMPARISON_CARDS = [
  {
    title: "INVEST & GROW",
    rows: [
      {
        label: "PRIMARY OBJECTIVE",
        value:
          "Unlock capital from a portion of the existing book while continuing to produce and grow.",
      },
      {
        label: "CONTINUED PRODUCTION",
        value:
          "Continued production on qualifying new business, subject to carrier and contract terms.",
      },
      {
        label: "TRANSITION DIRECTION",
        value: "Continued business growth.",
      },
    ],
  },
  {
    title: "PARTNER & TRANSITION",
    rows: [
      {
        label: "PRIMARY OBJECTIVE",
        value:
          "Create liquidity now and develop a gradual, collaborative succession plan.",
      },
      {
        label: "CONTINUED PRODUCTION",
        value:
          "Subject to the negotiated transition and applicable carrier and contract terms.",
      },
      {
        label: "TRANSITION DIRECTION",
        value: "Gradual, collaborative succession.",
      },
    ],
  },
  {
    title: "RETIRE ON YOUR TERMS",
    rows: [
      {
        label: "PRIMARY OBJECTIVE",
        value: "Explore an orderly, negotiated exit when ready.",
      },
      {
        label: "CONTINUED PRODUCTION",
        value: "Subject to the negotiated exit and transition terms.",
      },
      {
        label: "TRANSITION DIRECTION",
        value: "Orderly, negotiated exit.",
      },
    ],
  },
] as const;

export function ComparisonSection() {
  return (
    <section className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="A FLEXIBLE APPROACH"
          title={
            <>
              Different objectives.
              <br />
              Different directions.
            </>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMPARISON_CARDS.map((card) => (
            <div
              key={card.title}
              className="border border-gold/60 bg-warm-white p-7 md:p-8"
            >
              <h3 className="border-b border-border pb-4 font-serif text-[18px] font-bold tracking-[0.02em] text-navy">
                {card.title}
              </h3>

              <div className="mt-5 space-y-5">
                {card.rows.map((row) => (
                  <div key={row.label}>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-slate">
                      {row.label}
                    </p>
                    <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-slate md:text-[15px]">
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 font-sans text-[13px] leading-[1.5] text-slate/80">
          Illustrative pathways; all structures are subject to valuation,
          contract terms, approvals and eligibility.
        </p>
      </Container>
    </section>
  );
}
