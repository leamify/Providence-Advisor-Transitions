import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const BOOK_WORTH_QUESTIONS = [
  "Do I have to be ready to retire?",
  "Can I explore selling only part of my book?",
  "Am I obligated to sell?",
  "Can I keep writing new business?",
  "How can I use the proceeds?",
  "Will you contact my clients during valuation?",
  "How long does a formal review take?",
] as const;

export function FaqSection() {
  return (
    <section className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="QUESTIONS ADVISORS ASK"
              title={
                <>
                  Questions worth
                  <br />
                  considering.
                </>
              }
              description="Explore detailed answers on the What Is Your Book Worth? page."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-t border-b border-border">
              {BOOK_WORTH_QUESTIONS.map((question) => (
                <Link
                  key={question}
                  href="/book-worth#faq"
                  className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-gold"
                >
                  <span className="font-sans text-[17px] font-semibold leading-[1.4] text-navy transition-colors group-hover:text-gold md:text-[18px]">
                    {question}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
