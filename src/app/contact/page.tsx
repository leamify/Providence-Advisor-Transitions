import type { Metadata } from "next";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactSections } from "@/components/contact/ContactSections";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a confidential conversation or send an inquiry to Providence Advisor Transitions.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactSections />
      <CtaSection subtitle="A thoughtful investment. Greater financial flexibility. Your business, still moving forward." />
    </>
  );
}
