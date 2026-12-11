import type { Metadata } from "next";
import { PathwaysHeroSection } from "@/components/pathways/PathwaysHeroSection";
import { PathwayDetailSections } from "@/components/pathways/PathwayDetailSections";
import { EconomicComponentsSection } from "@/components/pathways/EconomicComponentsSection";
import { ComparisonSection } from "@/components/pathways/ComparisonSection";
import { ProvidenceDifferenceSection } from "@/components/pathways/ProvidenceDifferenceSection";
import { FaqAccordion, type FaqItem } from "@/components/shared/FaqAccordion";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Partnership Pathways",
  description:
    "Explore three flexible partnership pathways with Providence: Invest & Grow, Partner & Transition, and Retire on Your Terms.",
};

const PATHWAYS_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Can I create liquidity and continue producing?",
    answer:
      "Yes. Under the Invest & Grow pathway, producers may unlock capital from a portion of an existing FIA book while continuing to serve clients, subject to valuation, diligence, transferability, and applicable carrier and contract terms.",
  },
  {
    question: "Do I need to be ready to retire?",
    answer:
      "No. Retirement is one possible outcome, not a prerequisite for partnering with Providence.",
  },
  {
    question: "Can a transition happen gradually?",
    answer:
      "Yes. The Partner & Transition pathway is designed for advisors who want financial flexibility now while developing a gradual, collaborative succession plan.",
  },
  {
    question: "Are all three pathways available to every producer?",
    answer:
      "All partnership arrangements depend on individual business review, valuation, eligibility, carrier and contract terms, and negotiated documentation.",
  },
  {
    question: "What happens after the initial conversation?",
    answer:
      "If both parties wish to explore further, we move into a high-level business overview at your pace and with complete discretion.",
  },
];

export default function PartnershipPathwaysPage() {
  return (
    <>
      <PathwaysHeroSection />
      <PathwayDetailSections />
      <EconomicComponentsSection />
      <ComparisonSection />
      <ProvidenceDifferenceSection />
      <FaqAccordion items={PATHWAYS_FAQ_ITEMS} note="" />
      <CtaSection />
    </>
  );
}
