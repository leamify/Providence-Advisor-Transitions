import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-pure-white py-20 md:py-28">
      <Container>
        <h1 className="font-serif text-[34px] font-bold leading-[1.15] tracking-[-0.015em] text-navy md:text-[48px] lg:text-[52px]">
          Privacy Policy
        </h1>
      </Container>
    </section>
  );
}
