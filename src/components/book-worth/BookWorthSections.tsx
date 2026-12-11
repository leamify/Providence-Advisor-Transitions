import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const VALUATION_FACTORS = [
  {
    number: "01",
    title: "CURRENT IN-FORCE ACCOUNT VALUE",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "02",
    title: "DATA QUALITY AND DOCUMENTATION",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "03",
    title: "CARRIER MIX AND PRODUCT CHARACTERISTICS",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "04",
    title: "SERVICING AND AGENT-OF-RECORD RIGHTS",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "05",
    title: "CLIENT / HOUSEHOLD CONCENTRATION",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "06",
    title: "HISTORICAL AND ONGOING PRODUCTION",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "07",
    title: "POLICY AGE AND SURRENDER SCHEDULES",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
  {
    number: "08",
    title: "CLIENT CONTINUITY AND TRANSITION PLAN",
    description: "[Valuation content to be supplied and approved by Providence.]",
  },
] as const;

const PATHWAY_CARDS = [
  {
    title: "INVEST & GROW",
    description:
      "Create liquidity from an existing FIA book while continuing to produce and grow.",
    href: "/partnership-pathways#invest-and-grow",
  },
  {
    title: "PARTNER & TRANSITION",
    description:
      "Create financial flexibility while developing a gradual, collaborative succession plan.",
    href: "/partnership-pathways#partner-and-transition",
  },
  {
    title: "RETIRE ON YOUR TERMS",
    description: "Explore an orderly, negotiated exit when you\u2019re ready.",
    href: "/partnership-pathways#retire-on-your-terms",
  },
] as const;

export function BookWorthSections() {
  return (
    <>
      {/* Section 2: Understanding what influences value */}
      <section className="border-t border-border/60 bg-warm-white py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-[28px] font-bold leading-[1.24] tracking-[-0.007em] text-navy md:text-[34px]">
                Understanding what
                <br />
                influences value.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                An FIA book is considered in the context of several business and
                portfolio characteristics. These include its current in-force
                value, the quality of its records, carrier and product
                characteristics, servicing rights, production history and plans
                for client continuity.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: 8 Valuation Factors */}
      <section className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="FACTORS TO CONSIDER"
              title="A closer look at your business."
            />
            <p className="max-w-[360px] font-sans text-[14px] leading-[1.6] text-slate">
              Key factors considered, not a valuation formula or calculation
              methodology.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUATION_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="border border-border bg-warm-white p-6"
              >
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-serif text-[20px] font-normal text-navy">
                    {factor.number}
                  </span>
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-sans text-[12px] font-bold uppercase tracking-[0.08em] leading-[1.45] text-navy">
                  {factor.title}
                </h3>
                <p className="mt-2.5 font-sans text-[14px] leading-[1.6] text-slate">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4: Partnership Pathways */}
      <section className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="PARTNERSHIP PATHWAYS"
            title={
              <>
                Different objectives. Three
                <br />
                ways to explore a partnership.
              </>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PATHWAY_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col justify-between border border-border bg-pure-white p-7 transition-colors hover:border-gold"
              >
                <div>
                  <h3 className="font-serif text-[18px] font-bold tracking-[0.02em] text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[15px] leading-[1.6] text-slate">
                    {card.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-navy transition-colors group-hover:text-gold">
                  <span>Explore partnership pathways</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 5: Valuation Approach */}
      <section className="border-t border-border/60 bg-pure-white py-14 md:py-16">
        <Container>
          <div className="border border-border bg-warm-white p-7 md:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="VALUATION APPROACH"
                  title="How Providence approaches valuation"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                  [Explanation of Providence&rsquo;s valuation approach to be
                  supplied and approved by Providence.]
                </p>
                <p className="mt-2 font-sans text-[13px] text-slate/75">
                  (Client input required.)
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
