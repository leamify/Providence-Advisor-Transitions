import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const VALUATION_FACTORS = [
  {
    title: "Portfolio Composition",
    description:
      "Product mix, contract structures, and policy vintage across your book.",
  },
  {
    title: "Carrier Profile",
    description: "Issuing carrier diversification and applicable contract terms.",
  },
  {
    title: "Client Persistency",
    description:
      "Historical retention, surrender schedules, and projected longevity.",
  },
  {
    title: "Partnership Scope",
    description:
      "Alignment with growth, gradual succession, or exit objectives.",
  },
] as const;

export function BookWorthSection() {
  return (
    <section className="bg-warm-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="WHAT IS YOUR BOOK WORTH?"
            title={
              <>
                Understanding the value
                <br />
                of your FIA business.
              </>
            }
          />

          <div className="hidden lg:block">
            <Button
              href="/book-worth"
              variant="secondary"
              size="md"
              className="border-navy/40 text-[14px] px-6 py-3.5"
            >
              <span>Explore What Influences Book Value</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-border border border-border bg-pure-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {VALUATION_FACTORS.map((factor, index) => (
            <div
              key={factor.title}
              className={`p-6 md:p-7 ${
                index >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : ""
              }`}
            >
              <h3 className="font-sans text-[17px] font-semibold leading-[1.35] text-navy md:text-[18px]">
                {factor.title}
              </h3>
              <p className="mt-2.5 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
                {factor.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 lg:hidden">
          <Button
            href="/book-worth"
            variant="secondary"
            size="md"
            className="w-full"
          >
            <span>Explore What Influences Book Value</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
