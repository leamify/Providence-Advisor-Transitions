import type { Metadata } from "next";
import { BookWorthHeroSection } from "@/components/book-worth/BookWorthHeroSection";
import { BookWorthSections } from "@/components/book-worth/BookWorthSections";
import { FaqAccordion, type FaqItem } from "@/components/shared/FaqAccordion";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "What Is Your Book Worth?",
  description:
    "Understand the key business and portfolio characteristics that may influence the value of an established FIA book.",
};

const BOOK_WORTH_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What factors may influence the value of an FIA book?",
    answer: "[Response pending client input and approval.]",
  },
  {
    question: "Does portfolio composition matter?",
    answer:
      "Yes. Product mix, contract structures, and policy vintage are among the key factors reviewed when evaluating an FIA book.",
  },
  {
    question: "How are carrier and contract profiles considered?",
    answer:
      "Issuing carrier diversification, ratings, and applicable contract and transferability terms are reviewed as part of overall evaluation.",
  },
  {
    question: "Do policy age and surrender schedules matter?",
    answer:
      "Yes. Policy vintage, remaining surrender periods, and historical persistency help inform projected longevity.",
  },
  {
    question: "Does the intended partnership pathway matter?",
    answer:
      "Yes. Valuation and structure are considered alongside your objectives for continued production, gradual transition, or an orderly exit.",
  },
  {
    question: "Can I discuss my business before deciding what comes next?",
    answer:
      "Yes. Initial conversations are exploratory, confidential, and carry no obligation.",
  },
];

export default function BookWorthPage() {
  return (
    <>
      <BookWorthHeroSection />
      <BookWorthSections />
      <FaqAccordion
        note="[Client input required]"
        items={BOOK_WORTH_FAQ_ITEMS}
        bgClass="bg-warm-white"
      />
      <CtaSection subtitle="A thoughtful investment. Greater financial flexibility. Your business, still moving forward." />
    </>
  );
}
