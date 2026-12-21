import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function PathwaysHeroSection() {
  return (
    <section className="bg-pure-white py-12 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-4">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                PARTNERSHIP PATHWAYS
              </span>
              <span className="h-px w-20 bg-gold/60" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-[34px] font-bold leading-[1.15] tracking-[-0.015em] text-navy md:text-[48px] lg:text-[52px]">
              Three pathways. One flexible partnership.
            </h1>

            <p className="mt-4 font-serif text-[22px] font-normal leading-[1.35] text-slate md:text-[26px]">
              Where you go from here is up to you.
            </p>

            <p className="mt-5 max-w-[540px] font-sans text-[16px] leading-[1.6] text-slate md:text-[17px]">
              You may want capital to expand your practice, more time away from
              the office or a clear date to hand over the reins. Start with the
              path that best describes your priorities today.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                href="/contact#assessment"
                variant="primary"
                size="md"
                className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-7 py-4"
              >
                Request My Complimentary Assessment
              </Button>
              <Button
                href="/how-it-works"
                variant="secondary"
                size="md"
                className="w-full sm:w-auto border-navy/40 text-[13px] px-7 py-4"
              >
                How It Works
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[4px] border border-border bg-warm-white p-1.5">
              <Image
                src={BRAND_ASSETS.pathwaysHero}
                alt="Quiet private investment partner office interior with natural daylight"
                width={1080}
                height={1400}
                priority
                className="w-full rounded-[2px] object-cover aspect-[4/3] lg:aspect-[7/9]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
