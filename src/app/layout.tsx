import type { Metadata } from "next";
import "@/app/globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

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
      <body className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
        <CurrencyProvider>
          <SiteHeader />
          <main className="flex-1 w-full">{children}</main>
          <SiteFooter />
        </CurrencyProvider>
      </body>
    </html>
  );
}
