import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function EconomicComponentsSection() {
  return (
    <section className="border-t border-gold/40 bg-navy py-16 text-pure-white md:py-20">
      <Container>
        <div className="border border-gold/60 bg-navy-soft p-8 md:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                FLEXIBLE STRUCTURE
              </p>
              <h2 className="mt-3 font-serif text-[28px] font-bold leading-[1.24] text-pure-white md:text-[34px]">
                A lump sum today. The potential for income tomorrow.
              </h2>
              <p className="mt-4 font-sans text-[15px] leading-[1.65] text-pure-white/85 md:text-[16px]">
                Depending on the structure of your agreement, you may have the
                opportunity to receive a combination of upfront capital and
                ongoing income associated with future business generated from
                eligible existing client relationships.
              </p>
              <p className="mt-3 font-sans text-[15px] leading-[1.65] text-pure-white/85 md:text-[16px]">
                This may give you additional flexibility as you continue
                working, reduce your commitments or plan for retirement.
              </p>
              <p className="mt-5 font-sans text-[13px] leading-[1.5] text-gold-tint/90">
                Eligibility and payments depend on the agreement and applicable
                requirements. Future income is not guaranteed.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Button
                href="/contact#assessment"
                variant="gold"
                size="lg"
                className="w-full lg:w-auto text-[12px] tracking-[0.08em]"
              >
                Explore Your Options
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
