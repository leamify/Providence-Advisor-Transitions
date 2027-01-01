export type ConversionEventName =
  | "assessment_completed"
  | "private_inquiry_submitted"
  | "ebook_download_clicked"
  | "appointment_scheduled";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    __providenceAnalyticsConsent?: boolean;
  }
}

const firedInView = new Set<string>();

/**
 * Fires a consent-aware, PII-free conversion event when analytics is configured
 * and consent is granted. Never transmits names, emails, phones, or answers.
 * Deduplicates repeated calls for the same event+token within a page view.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  dedupeKey?: string,
): void {
  if (typeof window === "undefined") {
    return;
  }

  const key = dedupeKey ?? eventName;
  if (firedInView.has(key)) {
    return;
  }

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const hasConsent = window.__providenceAnalyticsConsent === true;

  if (!gaId || !hasConsent) {
    return;
  }

  firedInView.add(key);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName);
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName });
  }
}
