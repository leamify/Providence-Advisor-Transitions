import type { Metadata } from "next";
import { HowItWorksHeroSection } from "@/components/how-it-works/HowItWorksHeroSection";
import { HowItWorksSections } from "@/components/how-it-works/HowItWorksSections";
import { FaqAccordion, type FaqItem } from "@/components/shared/FaqAccordion";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "A considered, confidential process shaped around your FIA business, objectives, and preferred timeline.",
};

const HOW_IT_WORKS_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What happens during the initial conversation?",
    answer: "[Response pending client input and approval.]",
  },
  {
    question: "Do I need to prepare business or policy information?",
    answer:
      "No formal documentation is required for an introductory conversation. You can start by sharing a high-level view of your practice and objectives.",
  },
  {
    question: "Will I need to make a decision during the first discussion?",
    answer:
      "No. An initial conversation is exploratory and carries no obligation.",
  },
  {
    question: "Can I continue producing new business?",
    answer:
      "Yes. Depending on the pathway explored, producers may continue serving clients and writing new business.",
  },
  {
    question: "Can a transition happen gradually?",
    answer:
      "Yes. Gradual, multi-year succession planning is one of the core options Providence can discuss.",
  },
  {
    question: "What happens if I decide not to proceed?",
    answer:
      "There is no obligation at any stage. Discussions remain confidential whether or not you choose to move forward.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHeroSection />
      <HowItWorksSections />
      <FaqAccordion
        eyebrow="COMMON QUESTIONS"
        note="Placeholder responses pending final client review and approval."
        items={HOW_IT_WORKS_FAQ_ITEMS}
        bgClass="bg-warm-white"
      />
      <CtaSection
        title="Your next step can start with a conversation."
        subtitle="Explore what may be possible for the business you have built."
      />
    </>
  );
}
