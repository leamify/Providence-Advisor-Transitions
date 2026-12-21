import type { Metadata } from "next";
import { HowItWorksHeroSection } from "@/components/how-it-works/HowItWorksHeroSection";
import { HowItWorksSections } from "@/components/how-it-works/HowItWorksSections";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "A straightforward, confidential six-stage process shaped around your FIA business and preferred pace.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHeroSection />
      <HowItWorksSections />
      <CtaSection
        title="Start with a confidential conversation."
        subtitle="You can start with a general conversation, even if you’re years away from a decision."
        primaryLabel="Schedule a Confidential Conversation"
        primaryHref="/contact#schedule"
        secondaryLabel="Request My Complimentary Assessment"
        secondaryHref="/contact#assessment"
      />
    </>
  );
}
