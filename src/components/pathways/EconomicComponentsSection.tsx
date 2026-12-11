import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ECONOMIC_COMPONENTS = [
  {
    eyebrow: "COMPONENT 01",
    title: "Existing FIA book",
    description:
      "Capital investment through the purchase of an agreed portion of eligible in-force FIA business, subject to valuation, diligence and transferability.",
  },
  {
    eyebrow: "COMPONENT 02",
    title: "Future production",
    description:
      "The advisor continues producing and receives above street-level compensation on qualifying new business, subject to carrier and contract terms.",
  },
] as const;

export function EconomicComponentsSection() {
  return (
    <section className="border-t border-border/60 bg-surface-container-low py-16 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="PROPOSED SECTION — PENDING PROVIDENCE APPROVAL"
            title={
              <>
                Two complementary
                <br />
                economic components
              </>
            }
          />
          <p className="max-w-[360px] font-sans text-[14px] leading-[1.6] text-slate">
            Proposed section for client review and approval before publication;
            based on confidential discussion draft.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ECONOMIC_COMPONENTS.map((comp) => (
            <div
              key={comp.eyebrow}
              className="border border-gold/60 bg-pure-white p-7 md:p-9"
            >
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                {comp.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-[22px] font-bold leading-[1.3] text-navy">
                {comp.title}
              </h3>
              <p className="mt-3 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                {comp.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
