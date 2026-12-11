import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function AboutHeroSection() {
  return (
    <section className="bg-pure-white py-12 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-4">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                ABOUT PROVIDENCE
              </span>
              <span className="h-px w-20 bg-gold/60" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-[34px] font-bold leading-[1.15] tracking-[-0.015em] text-navy md:text-[48px] lg:text-[52px]">
              A partner in the
              <br />
              business you&rsquo;ve built.
            </h1>

            <p className="mt-5 font-serif text-[22px] font-normal leading-[1.35] text-slate md:text-[26px]">
              More flexibility for what comes next.
            </p>

            <p className="mt-5 max-w-[520px] font-sans text-[16px] leading-[1.6] text-slate md:text-[17px]">
              Providence works with established independent FIA producers to
              explore opportunities for liquidity, continued growth and
              transition&mdash;while respecting the business, relationships and
              goals they have built over time.
            </p>

            <div className="mt-6 border-l-2 border-gold pl-4">
              <p className="font-sans text-[14px] font-semibold leading-[1.5] text-navy">
                Investing in established advisors &bull; Creating liquidity &bull;
                Supporting continued growth
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-7 py-4"
              >
                Schedule a Confidential Conversation
              </Button>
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
                src={BRAND_ASSETS.aboutDesktop}
                alt="Quiet private investment partner office interior with natural daylight"
                width={1080}
                height={1400}
                priority
                className="hidden w-full rounded-[2px] object-cover lg:block lg:aspect-[7/9]"
              />
              <Image
                src={BRAND_ASSETS.aboutMobile}
                alt="Quiet private investment partner office interior with natural daylight"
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
