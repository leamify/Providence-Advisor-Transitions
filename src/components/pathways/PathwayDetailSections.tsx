import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";

const PATHWAY_DETAILS = [
  {
    id: "invest-and-grow",
    eyebrow: "01 / INVEST & GROW",
    title: "Create liquidity.\nContinue building.",
    lead: "Unlock capital from a portion of an existing book while continuing to produce and grow.",
    body: "For producers who want to realize liquidity from a portion of their existing business without stepping away from client advice.",
    bullets: [
      "Liquidity from an existing FIA book.",
      "Continued production and new business.",
      "Potential ongoing building of the business.",
    ],
    image: BRAND_ASSETS.pathwayInvestGrow,
    imageAlt: "Established independent financial advisor seated at a walnut desk",
    imageLeft: false,
    bgClass: "bg-warm-white",
  },
  {
    id: "partner-and-transition",
    eyebrow: "02 / PARTNER & TRANSITION",
    title: "Create flexibility for\na gradual transition.",
    lead: "Create liquidity now while developing a gradual, collaborative succession plan.",
    body: "For producers considering how to transition over time while maintaining continuity of client relationships and business goals.",
    bullets: [
      "Financial flexibility.",
      "Gradual succession planning.",
      "A collaborative transition approach.",
    ],
    image: BRAND_ASSETS.pathwayPartnerTransition,
    imageAlt: "Two senior business professionals having a focused planning discussion",
    imageLeft: true,
    bgClass: "bg-pure-white",
  },
  {
    id: "retire-on-your-terms",
    eyebrow: "03 / RETIRE ON YOUR TERMS",
    title: "Consider an orderly\nexit when you\u2019re ready.",
    lead: "Explore an orderly, negotiated exit when you\u2019re ready.",
    body: "For producers who are considering a transition into retirement and want to discuss a structured approach on their own timeline.",
    bullets: [
      "A negotiated exit.",
      "Consideration of client transition.",
      "Options aligned to your desired transition schedule.",
    ],
    image: BRAND_ASSETS.pathwayRetireTerms,
    imageAlt: "Calm architectural office conference room with warm oak and limestone",
    imageLeft: false,
    bgClass: "bg-warm-white",
  },
] as const;

export function PathwayDetailSections() {
  return (
    <>
      {PATHWAY_DETAILS.map((item) => (
        <section
          key={item.id}
          id={item.id}
          className={`${item.bgClass} border-t border-border/60 py-16 md:py-20 lg:py-24 scroll-mt-20`}
        >
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div
                className={`lg:col-span-6 ${
                  item.imageLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
                  {item.eyebrow}
                </p>

                <h2 className="mt-3 whitespace-pre-line font-serif text-[28px] font-bold leading-[1.22] tracking-[-0.007em] text-navy md:text-[36px]">
                  {item.title}
                </h2>

                <p className="mt-4 font-sans text-[16px] font-semibold leading-[1.5] text-navy md:text-[17px]">
                  {item.lead}
                </p>

                <p className="mt-3 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
                  {item.body}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 font-sans text-[15px] leading-[1.5] text-slate"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-navy transition-colors hover:text-gold"
                  >
                    <span>Explore a confidential conversation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className={`lg:col-span-6 ${
                  item.imageLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="rounded-[4px] border border-border bg-pure-white p-1.5">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={900}
                    className="w-full rounded-[2px] object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>
      ))}
    </>
  );
}
