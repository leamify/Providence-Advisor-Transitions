"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Lock } from "lucide-react";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Button } from "@/components/ui/Button";

export function AccessGateForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const nextParam = searchParams.get("next") ?? "/";
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, next: nextParam }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        redirectTo?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error ?? "Invalid password. Please try again.");
        setSubmitting(false);
        return;
      }

      router.push(data.redirectTo || "/");
      router.refresh();
    } catch {
      setError("Unable to verify password right now. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[460px] border border-border border-t-2 border-t-gold bg-pure-white p-8 sm:p-10">
      <div className="flex flex-col items-center text-center">
        <Image
          src={BRAND_ASSETS.logoColour}
          alt="Providence Advisor Transitions"
          width={112}
          height={112}
          priority
          className="-my-3 h-[112px] w-[112px] object-contain"
        />

        <div className="mt-4 flex items-center gap-3">
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate">
            PRIVATE REVIEW ACCESS
          </span>
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
        </div>

        <h1 className="mt-3 font-serif text-[28px] font-bold leading-[1.22] text-navy sm:text-[32px]">
          Providence Advisor Transitions
        </h1>

        <p className="mt-3 font-sans text-[15px] leading-[1.6] text-slate">
          Enter the shared access password to review this private website.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="site-access-password"
            className="block font-sans text-[13px] font-semibold text-navy"
          >
            Access Password
          </label>
          <div className="relative mt-1.5">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate/60"
              aria-hidden="true"
            />
            <input
              id="site-access-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter website password"
              className="w-full rounded-[2px] border border-border bg-warm-white/60 py-3 pl-10 pr-11 font-sans text-[15px] text-navy placeholder:text-slate/60 focus:border-navy focus:bg-pure-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-slate hover:text-navy focus-visible:outline-2 focus-visible:outline-gold cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error ? (
          <p
            role="alert"
            className="border-l-2 border-gold bg-warm-white px-3.5 py-2.5 font-sans text-[14px] text-navy"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full text-[12px] tracking-[0.08em] disabled:opacity-60"
        >
          {submitting ? "Verifying..." : "Unlock Website"}
        </Button>
      </form>
    </div>
  );
}
