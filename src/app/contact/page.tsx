import type { Metadata } from "next";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactSections } from "@/components/contact/ContactSections";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a complimentary assessment, schedule a confidential conversation, send a private inquiry, or download the advisor guide.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactSections />
      <CtaSection />
    </>
  );
}
