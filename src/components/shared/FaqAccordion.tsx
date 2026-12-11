"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

interface FaqAccordionProps {
  eyebrow?: string;
  title?: React.ReactNode;
  note?: string;
  items: readonly FaqItem[];
  bgClass?: string;
}

export function FaqAccordion({
  eyebrow = "FAQ",
  title = (
    <>
      Questions worth
      <br />
      considering.
    </>
  ),
  note = "Answers below are introductory placeholders pending final client review.",
  items,
  bgClass = "bg-pure-white",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className={`border-t border-border/60 ${bgClass} py-16 md:py-20 lg:py-24`}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={eyebrow} title={title} />
            {note ? (
              <p className="mt-4 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
                {note}
              </p>
            ) : null}
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-t border-b border-border">
              {items.map((item, index) => {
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
