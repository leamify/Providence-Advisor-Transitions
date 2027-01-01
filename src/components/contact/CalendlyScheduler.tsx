"use client";

import { useEffect } from "react";
import Script from "next/script";
import { Calendar, ExternalLink } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";

export function CalendlyScheduler() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() ?? "";

  useEffect(() => {
    if (!calendlyUrl) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://calendly.com") {
        return;
      }

      if (
        event.data &&
        typeof event.data === "object" &&
        "event" in event.data &&
        (event.data as { event?: string }).event === "calendly.event_scheduled"
      ) {
        trackConversionEvent("appointment_scheduled");
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [calendlyUrl]);

  if (!calendlyUrl) {
    return (
      <div className="flex flex-col items-center justify-center border border-gold/60 bg-warm-white px-6 py-12 text-center md:py-16">
        <Calendar className="h-6 w-6 text-gold" aria-hidden="true" />
        <p className="mt-4 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-navy">
          SCHEDULE A CONFIDENTIAL CONVERSATION
        </p>
        <p className="mt-2 max-w-md font-sans text-[14px] leading-[1.6] text-slate">
          Direct scheduling will appear here once{" "}
          <code className="font-mono text-[12px] text-navy">
            NEXT_PUBLIC_CALENDLY_URL
          </code>{" "}
          is configured. You may also submit an assessment or private inquiry on
          this page without booking a time first.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-gold/60 bg-warm-white p-4 md:p-6">
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
      <div
        className="calendly-inline-widget w-full bg-pure-white"
        data-url={calendlyUrl}
        title="Private conversation"
        style={{ minWidth: "280px", height: "630px" }}
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="font-sans text-[13px] text-slate">
          Prefer to open the scheduler in a separate tab?
        </p>
        <a
          href={calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold text-navy underline decoration-gold/70 underline-offset-4 hover:text-gold"
        >
          <span>Schedule a Confidential Conversation</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
