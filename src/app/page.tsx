import { HeroSection } from "@/components/home/HeroSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { PathwaysSection } from "@/components/home/PathwaysSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { BookWorthSection } from "@/components/home/BookWorthSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ApproachSection />
      <PathwaysSection />
      <HowItWorksSection />
      <BookWorthSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
