import { Suspense } from "react";
import type { Metadata } from "next";
import { AccessGateForm } from "@/components/auth/AccessGateForm";

export const metadata: Metadata = {
  title: "Access Required",
  description:
    "Private review access for Providence Advisor Transitions.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccessPage() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-warm-white px-6 py-12">
      <Suspense fallback={null}>
        <AccessGateForm />
      </Suspense>
      <p className="mt-6 text-center font-sans text-[12px] text-slate/80">
        Authorized reviewers only. Session remains active for 7 days.
      </p>
    </section>
  );
}
