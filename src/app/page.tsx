import { HeroSection } from "@/components/home/HeroSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { PathwaysSection } from "@/components/home/PathwaysSection";
import { CtaSection } from "@/components/home/CtaSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { FaqSection } from "@/components/home/FaqSection";
import { GuidePromoSection } from "@/components/shared/GuidePromoSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ApproachSection />
      <PathwaysSection />
      <CtaSection />
      <HowItWorksSection />
      <FaqSection />
      <GuidePromoSection />
    </>
  );
}
