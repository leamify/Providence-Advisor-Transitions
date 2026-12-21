import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";

export function PathwayDetailSections() {
  return (
    <>
      {/* 01 Invest & Grow */}
      <section
        id="invest-and-grow"
        className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                01 / INVEST &amp; GROW
              </p>

              <h2 className="mt-3 font-serif text-[28px] font-bold leading-[1.22] tracking-[-0.007em] text-navy md:text-[36px]">
                What if the business you&rsquo;ve already built could help
                finance the business you want to build?
              </h2>

              <p className="mt-4 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                If you&rsquo;re still growing, you can explore an upfront
                payment for an eligible portion of your existing FIA business
                and discuss how you would continue producing within the
                partnership.
              </p>

              <div className="mt-5 border-l-2 border-gold pl-4">
                <p className="font-sans text-[14px] font-semibold text-navy">
                  Your capital. Your choice.
                </p>
                <p className="mt-1 font-sans text-[14px] leading-[1.6] text-slate">
                  Reinvest in your practice, pursue a personal goal or take time
                  to decide. How you use unrestricted proceeds is up to you.
                  Reinvesting in the practice is one option.
                </p>
              </div>

              <p className="mt-4 font-sans text-[14px] leading-[1.6] text-slate">
                Before you decide, we&rsquo;ll discuss how new business would be
                placed, any exclusivity commitments and the support available to
                you.
              </p>

              <div className="mt-7">
                <Link
                  href="/contact?pathway=invest-grow"
                  className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-navy transition-colors hover:text-gold"
                >
                  <span>Explore Invest &amp; Grow</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[4px] border border-border bg-pure-white p-1.5">
                <Image
                  src={BRAND_ASSETS.pathwayInvestGrow}
                  alt="Established independent financial advisor seated at a walnut desk"
                  width={1200}
                  height={900}
                  className="w-full rounded-[2px] object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 Partner & Transition */}
      <section
        id="partner-and-transition"
        className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 lg:order-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                02 / PARTNER &amp; TRANSITION
              </p>

              <h2 className="mt-3 font-serif text-[28px] font-bold leading-[1.22] tracking-[-0.007em] text-navy md:text-[36px]">
                Stay involved. Gain flexibility. Plan ahead.
              </h2>

              <p className="mt-4 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                You might want to lead annual reviews while someone else handles
                routine requests. Or you might want to introduce a successor
                over several years. We&rsquo;ll discuss who takes on each
                responsibility and when, along with possible upfront and ongoing
                payments.
              </p>

              <div className="mt-7">
                <Link
                  href="/contact?pathway=partner-transition"
                  className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-navy transition-colors hover:text-gold"
                >
                  <span>Explore Partner &amp; Transition</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="rounded-[4px] border border-border bg-warm-white p-1.5">
                <Image
                  src={BRAND_ASSETS.pathwayPartnerTransition}
                  alt="Two senior business professionals having a focused planning discussion"
                  width={1200}
                  height={900}
                  className="w-full rounded-[2px] object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 Retire on Your Terms */}
      <section
        id="retire-on-your-terms"
        className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24 scroll-mt-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                03 / RETIRE ON YOUR TERMS
              </p>

              <h2 className="mt-3 font-serif text-[28px] font-bold leading-[1.22] tracking-[-0.007em] text-navy md:text-[36px]">
                Enjoy what you&rsquo;ve earned. Protect what you&rsquo;ve built.
              </h2>

              <p className="mt-4 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                Plan the purchase of eligible business alongside a coordinated
                handoff. Agree on who introduces the new service team, who
                follows up with clients and when your formal involvement ends.
              </p>

              <div className="mt-7">
                <Link
                  href="/contact?pathway=retire-terms"
                  className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-navy transition-colors hover:text-gold"
                >
                  <span>Explore Retirement Options</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[4px] border border-border bg-pure-white p-1.5">
                <Image
                  src={BRAND_ASSETS.pathwayRetireTerms}
                  alt="Calm architectural office conference room with warm oak and limestone"
                  width={1200}
                  height={900}
                  className="w-full rounded-[2px] object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
