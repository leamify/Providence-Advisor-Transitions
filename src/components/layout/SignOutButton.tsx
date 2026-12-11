"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function SignOutButton() {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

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
    <button
      type="button"
      onClick={handleSignOut}
      disabled={signingOut}
      aria-label="Sign out and lock website"
      title="Sign out and lock website"
      className="fixed bottom-6 left-6 z-30 inline-flex h-10 items-center gap-2 rounded-[2px] border border-gold/60 bg-navy px-3.5 font-sans text-[12px] font-semibold text-pure-white whitespace-nowrap transition-colors duration-200 hover:border-gold hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer disabled:opacity-60"
    >
      <LogOut className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
      <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
    </button>
  );
}
