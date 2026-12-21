import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "Confidential discussion",
  },
  {
    number: "02",
    title: "Mutual NDA",
  },
  {
    number: "03",
    title: "Book review and valuation",
  },
  {
    number: "04",
    title: "Customized proposal",
  },
  {
    number: "05",
    title: "Carrier and compliance review",
  },
  {
    number: "06",
    title: "Closing and ongoing partnership",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="border-y border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="THE PROCESS"
              title="How it works"
              description="Six considered stages from an initial confidential conversation through closing and ongoing partnership."
            />
            <div className="mt-7">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-navy transition-colors hover:text-gold"
              >
                <span>See How It Works</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-border border-t border-b border-border">
              {PROCESS_STAGES.map((stage) => (
                <li
                  key={stage.number}
                  className="flex items-center gap-8 py-5 md:gap-10 md:py-6"
                >
                  <span className="font-serif text-[20px] font-normal leading-none text-navy md:text-[22px]">
                    {stage.number}
                  </span>
                  <h3 className="font-serif text-[18px] font-bold leading-[1.35] text-navy md:text-[20px]">
                    {stage.title}
                  </h3>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
