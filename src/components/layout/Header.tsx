"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";
import { BRAND_ASSETS, SITE_NAVIGATION } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname === "/access") {
    return null;
  }

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/access");
      router.refresh();
      setSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-pure-white transition-all duration-200">
      <Container>
        <div
          className={`flex items-center justify-between gap-6 transition-all duration-200 ${
            isScrolled ? "h-16" : "h-[88px]"
          }`}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Providence Advisor Transitions — Home"
          >
            <Image
              src={BRAND_ASSETS.logoColour}
              alt="Providence Advisor Transitions"
              width={116}
              height={116}
              priority
              className={`object-contain transition-all duration-200 ${
                isScrolled
                  ? "-my-3 h-[84px] w-[84px]"
                  : "-my-4 h-[116px] w-[116px]"
              }`}
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {SITE_NAVIGATION.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-sans text-[14px] font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-navy underline decoration-gold decoration-2 underline-offset-8"
                      : "text-navy/85 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className={`normal-case tracking-normal transition-all duration-200 ${
                isScrolled
                  ? "px-5 py-2.5 text-[12px]"
                  : "px-6 py-3.5 text-[13px]"
              }`}
            >
              Schedule a Confidential Conversation
            </Button>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              title="Sign out and lock website"
              aria-label="Sign out and lock website"
              className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-border px-2.5 font-sans text-[12px] font-semibold text-slate transition-colors hover:border-navy hover:text-navy focus-visible:outline-2 focus-visible:outline-gold cursor-pointer disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only xl:not-sr-only">Sign Out</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-border bg-pure-white text-navy lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-border py-6 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {SITE_NAVIGATION.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-[15px] font-normal text-navy transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 space-y-2.5">
                <Button
                  href="/contact"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Schedule a Confidential Conversation
                </Button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-border bg-warm-white py-2.5 font-sans text-[13px] font-semibold text-slate transition-colors hover:border-navy hover:text-navy cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </nav>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
