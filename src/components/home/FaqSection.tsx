"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FAQ_ITEMS = [
  {
    question: "Can I continue producing new business?",
    answer:
      "Placeholder response pending client approval. Producers may explore liquidity from an existing FIA book while continuing to write new business and serve clients.",
  },
  {
    question: "Do I need to be ready to retire?",
    answer:
      "Placeholder response pending client approval. Retirement is one possible outcome, not a prerequisite for partnering with Providence.",
  },
  {
    question: "What happens to my existing client relationships?",
    answer:
      "Placeholder response pending client approval. Partnership and transition arrangements are structured around preserving and supporting your client relationships.",
  },
  {
    question: "Can a transition happen gradually?",
    answer:
      "Placeholder response pending client approval. Gradual, multi-year succession plans can be developed to align with your preferred schedule.",
  },
  {
    question: "What happens after the initial conversation?",
    answer:
      "Placeholder response pending client approval. If both parties wish to explore further, we proceed to a high-level business overview at your pace and with complete discretion.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions worth
                  <br />
                  considering.
                </>
              }
            />
            <p className="mt-4 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
              Answers below are introductory placeholders pending final client
              review.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-t border-b border-border">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;

                return (
                  <div key={item.question}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
                    >
                      <span className="font-sans text-[17px] font-semibold leading-[1.4] text-navy md:text-[18px]">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-gold" aria-hidden="true">
                        {isOpen ? (
                          <X className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isOpen ? (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8"
                      >
                        <p className="font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                          {item.answer}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
