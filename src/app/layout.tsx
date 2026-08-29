import type { Metadata } from "next";
import "@/app/globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CookieBanner } from "@/components/common/CookieBanner";
import { BackToTop } from "@/components/common/BackToTop";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "CalcHub — Global Multi-Currency Finance Calculators",
    template: "%s | CalcHub",
  },
  description:
    "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 45+ world currencies.",
  keywords: [
    "finance calculator",
    "loan repayment calculator",
    "compound interest calculator",
    "multi-currency calculator",
    "mortgage calculator",
    "budget planner",
  ],
  authors: [{ name: "CalcHub Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "CalcHub",
    title: "CalcHub — Global Multi-Currency Finance Calculators",
    description:
      "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 45+ world currencies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CalcHub — Global Multi-Currency Finance Calculators",
    description:
      "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 45+ world currencies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body suppressHydrationWarning className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
        {/* Item 9: Skip to Main Content Link for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-brand-700 focus:text-white focus:font-bold focus:text-xs focus:rounded-xl focus:shadow-elevated focus:outline-none focus:ring-2 focus:ring-accent-400 transition-all"
        >
          Skip to main content
        </a>

        <CurrencyProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 w-full outline-none">
            {children}
          </main>
          <SiteFooter />
          <CookieBanner />
          <BackToTop />
        </CurrencyProvider>
      </body>
    </html>
  );
}

