"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const CONSENT_STORAGE_KEY = "providence_analytics_consent";
export const OPEN_CONSENT_EVENT = "providence:open-analytics-consent";

type ConsentState = "unset" | "granted" | "denied";

function initializeGa4(measurementId: string): void {
  if (typeof window === "undefined" || !measurementId) {
    return;
  }

  const win = window as unknown as Record<string, unknown>;
  win[`ga-disable-${measurementId}`] = false;

  if (win.__providenceGaInitialized === true) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }

  win.__providenceGaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments as unknown as Record<string, unknown>);
  };

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  if (!document.getElementById("providence-ga4-script")) {
    const script = document.createElement("script");
    script.id = "providence-ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      measurementId,
    )}`;
    document.head.appendChild(script);
  }
}

function disableGa4(measurementId: string): void {
  if (typeof window === "undefined") {
    return;
  }

  if (measurementId) {
    const win = window as unknown as Record<string, unknown>;
    win[`ga-disable-${measurementId}`] = true;
  }

  window.gtag?.("consent", "update", { analytics_storage: "denied" });
}

export function AnalyticsConsent() {
  const pathname = usePathname();
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

  const [consent, setConsent] = useState<ConsentState>("unset");
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    window.__providenceAnalyticsConsent = false;

    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (stored === "granted") {
        window.__providenceAnalyticsConsent = true;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setConsent("granted");
        setBannerOpen(false);
        if (measurementId) {
          initializeGa4(measurementId);
        }
      } else if (stored === "denied") {
        window.__providenceAnalyticsConsent = false;
        setConsent("denied");
        setBannerOpen(false);
        disableGa4(measurementId);
      } else {
        setConsent("unset");
        setBannerOpen(true);
      }
    } catch {
      setConsent("unset");
      setBannerOpen(true);
    }

    const handleOpenPreferences = () => {
      setBannerOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    };
  }, [measurementId]);

  if (pathname === "/access" || !bannerOpen) {
    return null;
  }

  const handleAccept = () => {
    window.__providenceAnalyticsConsent = true;
    setConsent("granted");
    setBannerOpen(false);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, "granted");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    if (measurementId) {
      initializeGa4(measurementId);
    }
  };

  const handleReject = () => {
    window.__providenceAnalyticsConsent = false;
    setConsent("denied");
    setBannerOpen(false);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, "denied");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    disableGa4(measurementId);
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics preferences"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/60 bg-pure-white py-4"
    >
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="max-w-2xl">
            <p className="font-sans text-[14px] leading-[1.55] text-navy">
              Analytics cookies help Providence Advisor Transitions understand
              website usage and improve its services.
              {consent !== "unset" ? (
                <span className="ml-1.5 font-semibold text-slate">
                  (Current preference:{" "}
                  {consent === "granted" ? "Accepted" : "Rejected"})
                </span>
              ) : null}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleReject}
              className="border-navy/40 px-5 py-2.5 text-[12px]"
            >
              Reject Analytics
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleAccept}
              className="px-5 py-2.5 text-[12px]"
            >
              Accept Analytics
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
