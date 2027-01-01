"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_ASSETS, SITE_NAVIGATION } from "@/lib/tokens";
import { OPEN_CONSENT_EVENT } from "@/components/layout/AnalyticsConsent";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/access") {
    return null;
  }

  return (
    <footer className="border-t border-pure-white/15 bg-navy text-pure-white">
      <Container className="py-12 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="inline-flex w-fit items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Providence Advisor Transitions — Home"
          >
            <Image
              src={BRAND_ASSETS.logoDark}
              alt="Providence Advisor Transitions"
              width={136}
              height={136}
              className="-my-6 h-[136px] w-[136px] object-contain"
            />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {SITE_NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-[14px] font-semibold text-pure-white/90 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-pure-white/15 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-sans text-[13px] leading-[1.6] text-pure-white/65">
            All potential arrangements are subject to valuation, diligence,
            eligibility, carrier and contract terms, applicable approvals, and
            negotiated documentation.
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-6 font-sans text-[12px] text-pure-white/70">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-pure-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal-disclosures"
              className="transition-colors hover:text-pure-white"
            >
              Legal Disclosures
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
              className="transition-colors hover:text-pure-white cursor-pointer"
            >
              Analytics Preferences
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
