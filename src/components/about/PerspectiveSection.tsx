import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CAPABILITY_PARAGRAPHS = [
  "Depending on the arrangement, you and your clients may have access to annuity specialists, investment advisory services, retirement income planning and life and health insurance professionals. We can also discuss coordination with estate planning attorneys and CPAs.",
  "We\u2019ll explain who provides each service, who manages day-to-day requests and how the team will work with you.",
] as const;

export function PerspectiveSection() {
  return (
    <section className="bg-navy py-16 text-pure-white md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="CAPABILITIES"
              theme="dark"
              title="Institutional resources. A boutique approach."
            />
            <p className="mt-5 font-sans text-[16px] leading-[1.65] text-pure-white/85 md:text-[17px]">
              Providence combines a disciplined acquisition process with the
              personal attention of a boutique organization. Our focus is on
              building enduring partnerships with a select group of independent
              professionals.
            </p>
            <div className="mt-6 h-px w-12 bg-gold" aria-hidden="true" />
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 font-sans text-[16px] leading-[1.65] text-pure-white/85 md:text-[17px]">
              {CAPABILITY_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
