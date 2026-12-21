import type { Metadata } from "next";
import { BookWorthHeroSection } from "@/components/book-worth/BookWorthHeroSection";
import { BookWorthSections } from "@/components/book-worth/BookWorthSections";
import { FaqAccordion, type FaqItem } from "@/components/shared/FaqAccordion";
import { GuidePromoSection } from "@/components/shared/GuidePromoSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "What Is Your Book Worth?",
  description:
    "Understand the eight key factors that influence the value of an established FIA practice.",
};

const BOOK_WORTH_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Do I have to be ready to retire?",
    answer:
      "No. You can request an assessment while you\u2019re actively growing your practice.",
  },
  {
    question: "Can I explore selling only part of my book?",
    answer:
      "Yes. We can discuss which business may qualify, subject to contractual and carrier requirements.",
  },
  {
    question: "Am I obligated to sell?",
    answer:
      "No. The preliminary assessment is complimentary and does not commit you to a transaction.",
  },
  {
    question: "Can I keep writing new business?",
    answer:
      "Certain arrangements allow continued production. We\u2019ll explain the placement requirements and any exclusivity terms before you decide.",
  },
  {
    question: "How can I use the proceeds?",
    answer:
      "You choose how to use unrestricted proceeds. You may want to reinvest in the practice, set funds aside or pursue a personal goal.",
  },
  {
    question: "Will you contact my clients during valuation?",
    answer:
      "We\u2019ll ask for your permission before contacting any of your clients.",
  },
  {
    question: "How long does a formal review take?",
    answer:
      "Timing depends on the records available, the complexity of the book and any carrier questions. We\u2019ll discuss a timeline once we understand the scope.",
  },
];

export default function BookWorthPage() {
  return (
    <>
      <BookWorthHeroSection />
      <BookWorthSections />
      <div id="faq" className="scroll-mt-20">
        <FaqAccordion
          eyebrow="FAQ"
          title="Questions advisors ask"
          note=""
          items={BOOK_WORTH_FAQ_ITEMS}
          bgClass="bg-pure-white"
        />
      </div>
      <GuidePromoSection
        title="Prefer to read first?"
        description="The Hidden Value of Your Annuity Practice includes a practical checklist for comparing offers beyond the upfront payment."
        bgClass="bg-warm-white"
      />
      <CtaSection />
    </>
  );
}
