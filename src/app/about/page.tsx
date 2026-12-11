import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { PerspectiveSection } from "@/components/about/PerspectiveSection";
import { WayForwardSection } from "@/components/about/WayForwardSection";
import { WhoWeWorkWithSection } from "@/components/about/WhoWeWorkWithSection";
import { PathwaysSection } from "@/components/home/PathwaysSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "About Providence",
  description:
    "Providence works with established independent FIA producers to explore opportunities for liquidity, continued growth and transition.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <PerspectiveSection />
      <WayForwardSection />
      <WhoWeWorkWithSection />
      <PathwaysSection
        headingTitle={
          <>
            Different objectives. Three
            <br />
            ways to explore a partnership.
          </>
        }
        subtitle=""
      />
      <CtaSection />
    </>
  );
}
