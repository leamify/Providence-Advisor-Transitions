import type { Metadata } from "next";
import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { BackToTop } from "@/components/layout/BackToTop";
import { SignOutButton } from "@/components/layout/SignOutButton";
import { AnalyticsConsent } from "@/components/layout/AnalyticsConsent";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source-sans-3",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Providence Advisor Transitions",
    template: "%s | Providence Advisor Transitions",
  },
  description:
    "Providence partners with established independent FIA producers to explore liquidity, continued growth and transition options — on their own timeline.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${sourceSans3.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-warm-white text-navy font-sans antialiased">
        <Header />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <SignOutButton />
        <BackToTop />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
