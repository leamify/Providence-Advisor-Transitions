import type { Metadata } from "next";
import { PathwaysHeroSection } from "@/components/pathways/PathwaysHeroSection";
import { PathwayDetailSections } from "@/components/pathways/PathwayDetailSections";
import { EconomicComponentsSection } from "@/components/pathways/EconomicComponentsSection";
import { ComparisonSection } from "@/components/pathways/ComparisonSection";
import { ProvidenceDifferenceSection } from "@/components/pathways/ProvidenceDifferenceSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Partnership Pathways",
  description:
    "Explore three flexible partnership pathways with Providence: Invest & Grow, Partner & Transition, and Retire on Your Terms.",
};

export default function PartnershipPathwaysPage() {
  return (
    <>
      <PathwaysHeroSection />
      <PathwayDetailSections />
      <EconomicComponentsSection />
      <ComparisonSection />
      <ProvidenceDifferenceSection />
      <CtaSection />
    </>
  );
}
