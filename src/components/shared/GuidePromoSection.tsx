import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface GuidePromoSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  bgClass?: string;
  href?: string;
}

export function GuidePromoSection({
  eyebrow = "COMPLIMENTARY ADVISOR GUIDE",
  title = "Still gathering ideas?",
  description = "The Hidden Value of Your Annuity Practice includes questions to ask a prospective partner and a worksheet for comparing proposals.",
  bgClass = "bg-warm-white",
  href = "/contact#guide",
}: GuidePromoSectionProps) {
  return (
    <section className={`border-t border-border/60 ${bgClass} py-16 md:py-20`}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 border border-border bg-pure-white p-7 md:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-4">
            <div className="w-full max-w-[260px] border border-border bg-warm-white p-1.5">
              <Image
                src={BRAND_ASSETS.guideCover}
                alt="The Hidden Value of Your Annuity Practice — A Guide for Independent FIA Advisors"
                width={612}
                height={792}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[26px] font-bold leading-[1.24] text-navy md:text-[32px]">
              {title}
            </h2>
            <p className="mt-3 max-w-[560px] font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
              {description}
            </p>
            <div className="mt-6">
              <Button
                href={href}
                variant="primary"
                size="md"
                className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-6 py-3.5"
              >
                Get the Complimentary Guide
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
