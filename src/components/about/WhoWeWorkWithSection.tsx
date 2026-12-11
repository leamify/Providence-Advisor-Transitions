import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ADVISOR_PROFILES = [
  {
    number: "01",
    eyebrow: "ACTIVE PRODUCERS",
    description:
      "Established FIA advisors seeking an investment partner and liquidity without retiring.",
  },
  {
    number: "02",
    eyebrow: "TRANSITION-MINDED ADVISORS",
    description:
      "Producers seeking financial flexibility and a gradual, self-directed transition.",
  },
  {
    number: "03",
    eyebrow: "SUCCESSION-FOCUSED FIRMS",
    description:
      "Owners seeking growth capital, client continuity and more financial options.",
  },
] as const;

export function WhoWeWorkWithSection() {
  return (
    <section className="border-y border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="WHO WE WORK WITH"
              title={
                <>
                  For professionals
                  <br />
                  who have built
                  <br />
                  something of their own.
                </>
              }
              description="Providence is intended for established independent FIA producers with existing books of business who are considering the next stage of their professional journey."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-t border-b border-border">
              {ADVISOR_PROFILES.map((profile) => (
                <div
                  key={profile.number}
                  className="flex items-start gap-6 py-6 md:gap-8 md:py-7"
                >
                  <span className="font-serif text-[22px] font-normal leading-none text-navy md:text-[24px]">
                    {profile.number}
                  </span>
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                      {profile.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[18px] font-bold leading-[1.4] text-navy md:text-[20px]">
                      {profile.description}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
