import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const APPROACH_PILLARS = [
  {
    title: "Capital Liquidity",
    description:
      "Explore liquidity from a portion of an existing FIA book without stepping away from your practice.",
  },
  {
    title: "Continued Production",
    description:
      "Retain the flexibility to continue serving clients, writing new business, and expanding your firm.",
  },
  {
    title: "Collaborative Succession",
    description:
      "Develop a gradual, multi-year transition plan shaped around your client relationships.",
  },
  {
    title: "Orderly Exit When Ready",
    description:
      "Explore a negotiated exit strictly on your own schedule when the time is right.",
  },
] as const;

export function ApproachSection() {
  return (
    <section className="bg-navy py-16 text-pure-white md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="THE PROVIDENCE APPROACH"
              theme="dark"
              title={
                <>
                  Your business. Your
                  <br />
                  timeline. More options.
                </>
              }
            />
            <div className="mt-6 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="mt-6 max-w-[420px] font-sans text-[16px] leading-[1.65] text-pure-white/80">
              Providence is an investment and growth partner for established
              independent FIA producers. Retirement is one possible
              outcome&mdash;not a prerequisite for engaging with us.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
              {APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-t border-gold/60 pt-5"
                >
                  <h3 className="font-sans text-[17px] font-semibold leading-[1.4] text-pure-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-sans text-[15px] leading-[1.6] text-pure-white/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
