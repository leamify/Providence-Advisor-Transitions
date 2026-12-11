import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function BookWorthHeroSection() {
  return (
    <section className="bg-pure-white py-12 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-4">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                WHAT IS YOUR BOOK WORTH?
              </span>
              <span className="h-px w-20 bg-gold/60" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-[34px] font-bold leading-[1.15] tracking-[-0.015em] text-navy md:text-[48px] lg:text-[52px]">
              Understanding the value
              <br />
              of your FIA business.
            </h1>

            <p className="mt-5 max-w-[520px] font-sans text-[16px] leading-[1.6] text-slate md:text-[17px]">
              Several factors may influence the value of an existing FIA book.
              Understanding the composition, documentation, carrier profile and
              continuity of the business can help frame the discussion.
            </p>

            <div className="mt-8">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-7 py-4"
              >
                Schedule a Confidential Conversation
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[4px] border border-border bg-warm-white p-1.5">
              <Image
                src={BRAND_ASSETS.bookWorthHero}
                alt="Refined private investment desk with leather portfolio in morning daylight"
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
