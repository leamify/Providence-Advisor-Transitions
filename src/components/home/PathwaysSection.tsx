import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Handshake, Landmark, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATHWAYS = [
  {
    title: "INVEST & GROW",
    description:
      "Create liquidity from an existing FIA book while continuing to produce and grow.",
    href: "/partnership-pathways#invest-and-grow",
    Icon: TrendingUp,
  },
  {
    title: "PARTNER & TRANSITION",
    description:
      "Create financial flexibility while developing a gradual, collaborative succession plan.",
    href: "/partnership-pathways#partner-and-transition",
    Icon: Handshake,
  },
  {
    title: "RETIRE ON YOUR TERMS",
    description: "Explore an orderly, negotiated exit when you're ready.",
    href: "/partnership-pathways#retire-on-your-terms",
    Icon: Landmark,
  },
] as const;

interface PathwaysSectionProps {
  headingTitle?: ReactNode;
  subtitle?: string;
}

export function PathwaysSection({
  headingTitle = (
    <>
      Three pathways. One
      <br />
      flexible partnership.
    </>
  ),
  subtitle = "Each pathway carries equal standing. Discussions are tailored to what you want to preserve and build next.",
}: PathwaysSectionProps) {
  return (
    <section className="bg-warm-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="PARTNERSHIP PATHWAYS" title={headingTitle} />
          {subtitle ? (
            <p className="max-w-[390px] font-sans text-[15px] leading-[1.6] text-slate">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-10 divide-y divide-border border border-border bg-pure-white">
          {PATHWAYS.map(({ title, description, href, Icon }) => (
            <Link
              key={title}
              href={href}
              className="group block px-6 py-7 transition-colors hover:bg-warm-white/40 md:px-9 md:py-8"
            >
              <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6">
                <div className="flex items-center gap-4 lg:col-span-4">
                  <Icon
                    className="h-5 w-5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-[17px] font-bold tracking-[0.02em] text-navy md:text-[18px]">
                    {title}
                  </h3>
                </div>

                <p className="max-w-[440px] font-sans text-[15px] leading-[1.6] text-slate lg:col-span-5">
                  {description}
                </p>

                <div className="flex items-center lg:col-span-3 lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 font-sans text-[14px] font-semibold text-navy transition-colors group-hover:text-gold whitespace-nowrap">
                    <span>Explore this pathway</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
