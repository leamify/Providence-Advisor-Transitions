import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { PerspectiveSection } from "@/components/about/PerspectiveSection";
import { DiscretionSection } from "@/components/about/DiscretionSection";
import { WhoWeWorkWithSection } from "@/components/about/WhoWeWorkWithSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "About Providence",
  description:
    "A personal approach to the future of your practice. Built around the business you've built.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <PerspectiveSection />
      <DiscretionSection />
      <WhoWeWorkWithSection />
      <CtaSection
        title="What would you like to keep doing?"
        subtitle="You can start with that one question. There’s no need to decide on a retirement date or prepare a list of clients."
        primaryLabel="Schedule a Confidential Conversation"
        primaryHref="/contact#schedule"
        secondaryLabel=""
        secondaryHref=""
      />
    </>
  );
}
