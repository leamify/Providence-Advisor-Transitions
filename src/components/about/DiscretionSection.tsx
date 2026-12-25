import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DISCRETION_PARAGRAPHS = [
  "We recognize that exploring the future of your practice is a deeply personal and commercially sensitive decision.",
  "Providence approaches every prospective partnership with discretion, professionalism and respect for the relationships you\u2019ve built.",
  "We believe introductions, detailed commercial discussions and the exchange of business information are best conducted privately, within an established framework of mutual trust.",
] as const;

export function DiscretionSection() {
  return (
    <section className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="MUTUAL TRUST"
              title="A Commitment to Discretion"
            />
            <div className="mt-6 h-px w-12 bg-gold" aria-hidden="true" />
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 font-sans text-[16px] leading-[1.65] text-slate md:text-[17px]">
              {DISCRETION_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
