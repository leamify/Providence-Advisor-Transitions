import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="bg-pure-white py-12 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-4">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                CAPITAL. CONTINUITY. CHOICE.
              </span>
              <span className="h-px w-20 bg-gold/60" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-[34px] font-bold leading-[1.15] tracking-[-0.015em] text-navy md:text-[48px] lg:text-[52px]">
              Unlock the value of the business you&rsquo;ve built.
            </h1>

            <p className="mt-4 font-serif text-[22px] font-normal leading-[1.35] text-slate md:text-[26px]">
              Without having to retire.
            </p>

            <div className="mt-5 max-w-[540px] space-y-3.5 font-sans text-[16px] leading-[1.6] text-slate md:text-[17px]">
              <p>
                You&rsquo;ve spent years earning your clients&rsquo; trust and
                building your practice. Providence Advisor Transitions helps
                independent fixed indexed annuity (FIA) advisors explore the
                sale of all or part of an eligible book while planning the role
                they want to play next.
              </p>
              <p>
                We selectively pursue partnerships with established independent
                advisors who share our commitment to professional integrity,
                long-term relationships and exceptional client service.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:gap-4">
              <div className="flex flex-col">
                <Button
                  href="/contact#assessment"
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-7 py-4"
                >
                  Request My Complimentary Assessment
                </Button>
                <p className="mt-2.5 font-sans text-[13px] leading-[1.5] text-slate">
                  Complimentary. Confidential. No obligation.
                  <br />
                  No client names, policy numbers or detailed business records
                  required.
                </p>
              </div>

              <Button
                href="/partnership-pathways"
                variant="secondary"
                size="md"
                className="w-full sm:w-auto border-navy/40 text-[13px] px-7 py-4"
              >
                Explore Partnership Pathways
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[4px] border border-border bg-warm-white p-1.5">
              <Image
                src={BRAND_ASSETS.heroDesktop}
                alt="Refined boutique investment office interior with natural morning window light"
                width={1080}
                height={1400}
                priority
                className="hidden w-full rounded-[2px] object-cover lg:block lg:aspect-[7/9]"
              />
              <Image
                src={BRAND_ASSETS.heroMobile}
                alt="Refined boutique investment office interior with natural morning window light"
                width={900}
                height={760}
                priority
                className="block w-full rounded-[2px] object-cover aspect-[4/3] lg:hidden"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
