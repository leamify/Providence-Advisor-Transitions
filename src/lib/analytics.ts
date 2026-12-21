export type ConversionEventName =
  | "assessment_submitted"
  | "inquiry_submitted"
  | "booking_completed"
  | "guide_downloaded";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    __providenceAnalyticsConsent?: boolean;
  }
}

/**
 * Fires a consent-aware, PII-free conversion event when analytics is configured
 * and consent is granted. Never transmits names, emails, phones, or answers.
 */
export function trackConversionEvent(eventName: ConversionEventName): void {
  if (typeof window === "undefined") {
    return;
  }

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const hasConsent = window.__providenceAnalyticsConsent === true;

  if (!gaId || !hasConsent) {
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName);
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName });
  }
}
