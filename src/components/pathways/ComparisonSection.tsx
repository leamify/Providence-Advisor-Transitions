import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const COMPARISON_ROWS = [
  {
    label: "Your role",
    investGrow: "Keep producing",
    partnerTransition: "Reduce duties in stages",
    retireTerms: "Conclude your role on an agreed date",
  },
  {
    label: "Client service",
    investGrow: "Agree on team support",
    partnerTransition: "Introduce shared or phased service",
    retireTerms: "Arrange a handoff and follow-up",
  },
  {
    label: "Upfront capital",
    investGrow: "Explore a partial sale",
    partnerTransition: "Discuss payment and timing",
    retireTerms: "Negotiate purchase terms",
  },
  {
    label: "Future income",
    investGrow: "Ask what qualifies",
    partnerTransition: "Explore a combination of payments",
    retireTerms: "Confirm eligibility after departure",
  },
  {
    label: "First question",
    investGrow: "Where would I invest the proceeds?",
    partnerTransition: "What would I hand over first?",
    retireTerms: "Who will take my clients\u2019 calls?",
  },
] as const;

const MOBILE_PATHWAYS = [
  {
    title: "Invest & Grow",
    key: "investGrow" as const,
  },
  {
    title: "Partner & Transition",
    key: "partnerTransition" as const,
  },
  {
    title: "Retire on Your Terms",
    key: "retireTerms" as const,
  },
] as const;

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24 scroll-mt-20"
    >
      <Container>
        <SectionHeading
          eyebrow="PATHWAY COMPARISON"
          title="Which pathway is right for you?"
        />

        {/* Desktop Comparison Table */}
        <div className="mt-10 hidden overflow-hidden border border-border bg-pure-white lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-warm-white">
                <th className="w-1/4 px-6 py-4 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-slate">
                  Your priority
                </th>
                <th className="w-1/4 border-l border-border px-6 py-4 font-serif text-[17px] font-bold text-navy">
                  Invest &amp; Grow
                </th>
                <th className="w-1/4 border-l border-border px-6 py-4 font-serif text-[17px] font-bold text-navy">
                  Partner &amp; Transition
                </th>
                <th className="w-1/4 border-l border-border px-6 py-4 font-serif text-[17px] font-bold text-navy">
                  Retire on Your Terms
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="px-6 py-5 font-sans text-[14px] font-semibold text-navy"
                  >
                    {row.label}
                  </th>
                  <td className="border-l border-border px-6 py-5 font-sans text-[15px] leading-[1.55] text-slate">
                    {row.investGrow}
                  </td>
                  <td className="border-l border-border px-6 py-5 font-sans text-[15px] leading-[1.55] text-slate">
                    {row.partnerTransition}
                  </td>
                  <td className="border-l border-border px-6 py-5 font-sans text-[15px] leading-[1.55] text-slate">
                    {row.retireTerms}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Narrow-Screen Stacked Comparison (Labels Repeated per Pathway) */}
        <div className="mt-8 space-y-6 lg:hidden">
          {MOBILE_PATHWAYS.map((pathway) => (
            <div
              key={pathway.key}
              className="border border-gold/60 bg-warm-white p-6"
            >
              <h3 className="border-b border-border pb-3 font-serif text-[20px] font-bold text-navy">
                {pathway.title}
              </h3>
              <dl className="mt-4 space-y-4">
                {COMPARISON_ROWS.map((row) => (
                  <div key={`${pathway.key}-${row.label}`}>
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-slate">
                      {row.label}
                    </dt>
                    <dd className="mt-1 font-sans text-[15px] leading-[1.55] text-navy">
                      {row[pathway.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
