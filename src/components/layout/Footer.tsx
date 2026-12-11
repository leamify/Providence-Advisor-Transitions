"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_ASSETS, SITE_NAVIGATION } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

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
            <a
              href="#linkedin"
              aria-label="Providence Advisor Transitions on LinkedIn"
              className="inline-flex items-center gap-1.5 font-sans text-[14px] font-semibold text-pure-white/90 transition-colors hover:text-gold"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </nav>
        </div>

        <div className="mt-10 border-t border-pure-white/15 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-sans text-[13px] leading-[1.6] text-pure-white/65">
            All potential arrangements are subject to valuation, diligence,
            eligibility, carrier and contract terms, applicable approvals, and
            negotiated documentation. Contact details pending final client
            confirmation.
          </p>

          <div className="flex shrink-0 items-center gap-6 font-sans text-[12px] text-pure-white/70">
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
          </div>
        </div>
      </Container>
    </footer>
  );
}
