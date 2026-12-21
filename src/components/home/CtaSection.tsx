import { Calendar } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface CtaSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaSection({
  eyebrow = "CONFIDENTIAL DISCUSSION",
  title = "You\u2019ve helped your clients plan for retirement. Who\u2019s helping you plan for yours?",
  subtitle = "Start with a complimentary, no-obligation assessment. We\u2019ll discuss your priorities and possible paths. A formal book review comes later, after a mutual non-disclosure agreement.",
  primaryLabel = "Request My Complimentary Assessment",
  primaryHref = "/contact#assessment",
  secondaryLabel = "Schedule a Confidential Conversation",
  secondaryHref = "/contact#schedule",
}: CtaSectionProps) {
  return (
    <section className="bg-navy py-16 text-pure-white md:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-[780px] text-left md:text-center">
          {eyebrow ? (
            <p className="hidden font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-gold md:block">
              {eyebrow}
            </p>
          ) : null}

          <h2 className="font-serif text-[28px] font-bold leading-[1.24] text-pure-white md:mt-4 md:text-[36px]">
            {title}
          </h2>

          {subtitle ? (
            <p className="mt-4 font-sans text-[16px] leading-[1.6] text-pure-white/80">
              {subtitle}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-center sm:gap-4">
            <Button
              href={primaryHref}
              variant="gold"
              size="lg"
              className="w-full sm:w-auto text-[12px] md:text-[13px]"
            >
              {primaryHref.includes("schedule") ? (
                <Calendar className="h-4 w-4" aria-hidden="true" />
              ) : null}
              <span>{primaryLabel}</span>
            </Button>

            {secondaryLabel && secondaryHref ? (
              <Button
                href={secondaryHref}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto border-pure-white/35 bg-transparent text-pure-white hover:border-gold hover:text-gold text-[13px]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{secondaryLabel}</span>
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
