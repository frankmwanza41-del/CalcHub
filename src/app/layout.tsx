import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CookieBanner } from "@/components/common/CookieBanner";
import { BackToTop } from "@/components/common/BackToTop";
import { Analytics } from "@vercel/analytics/next";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1B2A4A" },
    { media: "(prefers-color-scheme: dark)", color: "#1B2A4A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "https://calc-hub-kohl.vercel.app"),
  title: {
    default: "CalcHub — Global Multi-Currency Finance Calculators",
    template: "%s | CalcHub",
  },
  description:
    "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 50+ world currencies.",
  keywords: [
    "finance calculator",
    "loan repayment calculator",
    "compound interest calculator",
    "multi-currency calculator",
    "mortgage calculator",
    "budget planner",
    "currency converter",
    "retirement calculator",
    "salary tax calculator",
  ],
  authors: [{ name: "CalcHub Team" }],
  creator: "CalcHub",
  publisher: "CalcHub",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "CalcHub",
    title: "CalcHub — Global Multi-Currency Finance Calculators",
    description:
      "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 50+ world currencies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CalcHub — Global Multi-Currency Finance Calculators",
    description:
      "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 50+ world currencies.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`scroll-smooth ${fontSans.variable} ${fontHeading.variable} ${fontMono.variable}`}
    >
      <body suppressHydrationWarning className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
        {/* Skip to Main Content Link for Keyboard Accessibility */}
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
        <Analytics />
      </body>
    </html>
  );
}

