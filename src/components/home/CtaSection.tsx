import { Calendar } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface CtaSectionProps {
  title?: string;
  subtitle?: string;
}

export function CtaSection({
  title = "Your business. Your timeline. More options.",
  subtitle = "Start with a confidential conversation about what comes next.",
}: CtaSectionProps) {
  return (
    <section className="bg-navy py-16 text-pure-white md:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-[760px] text-left md:text-center">
          <p className="hidden font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-gold md:block">
            CONFIDENTIAL DISCUSSION
          </p>

          <h2 className="font-serif text-[30px] font-bold leading-[1.22] text-pure-white md:mt-4 md:text-[36px]">
            {title}
          </h2>

          <p className="mt-4 font-sans text-[16px] leading-[1.6] text-pure-white/80">
            {subtitle}
          </p>

          <div className="mt-8 flex justify-start md:justify-center">
            <Button
              href="/contact"
              variant="gold"
              size="lg"
              className="w-full md:w-auto text-[12px] md:text-[13px]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Schedule a Confidential Conversation</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
