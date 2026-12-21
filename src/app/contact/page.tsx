import type { Metadata } from "next";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactSections } from "@/components/contact/ContactSections";
import { GuidePromoSection } from "@/components/shared/GuidePromoSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a complimentary assessment, schedule a confidential conversation, or send a private inquiry to Providence Advisor Transitions.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactSections />
      <div id="guide" className="scroll-mt-20">
        <GuidePromoSection
          title="Prefer to explore on your own?"
          description="Get the complimentary guide and use the worksheet to consider what you want to keep, change or hand over."
          bgClass="bg-pure-white"
        />
      </div>
      <CtaSection />
    </>
  );
}
