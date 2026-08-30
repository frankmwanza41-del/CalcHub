import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { AdSlot } from "@/components/common/AdSlot";
import { ShieldCheck, Globe, Zap, Calculator } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About CalcHub — Precision Global Financial Calculators",
  description:
    "Learn about CalcHub's mission to provide fast, modern, privacy-focused, multi-currency finance calculators across 50+ world currencies.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About CalcHub — Precision Global Financial Calculators",
    description:
      "Learn about CalcHub's mission to provide fast, modern, privacy-focused, multi-currency finance calculators across 50+ world currencies.",
    url: "/about",
    type: "website",
    siteName: "CalcHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "About CalcHub — Precision Global Financial Calculators",
    description:
      "Learn about CalcHub's mission to provide fast, modern, privacy-focused, multi-currency finance calculators across 50+ world currencies.",
  },
};

export default function AboutPage() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://calc-hub-kohl.vercel.app";

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About CalcHub",
    description:
      "CalcHub is a fast, modern, multi-currency financial calculator platform built to provide instant, tactile clarity for personal and business finance decisions.",
    url: `${baseUrl}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "CalcHub",
      url: baseUrl,
      logo: `${baseUrl}/icon.png`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
      <JsonLd schema={aboutSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <Breadcrumbs items={[{ label: "About" }]} />

      <div className="flex flex-col gap-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
          About CalcHub
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          CalcHub is a fast, modern, multi-currency financial calculator platform built to provide
          instant, tactile, engineered clarity for personal and business finance decisions.
        </p>
      </div>

      {/* Content Ad */}
      <AdSlot id="ad-about-content" format="leaderboard" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-ink-border shadow-card flex flex-col gap-2">
          <Globe className="w-6 h-6" style={{ color: "#1B2A4A" }} />
          <h2 className="text-lg font-bold text-ink">50+ World Currencies</h2>
          <p className="text-xs text-ink-subtle leading-relaxed">
            Every calculator works seamlessly across world currencies without hardcoded symbols
            or regional assumptions. Includes ZMW, NGN, KES, XOF, and more.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-ink-border shadow-card flex flex-col gap-2">
          <Zap className="w-6 h-6" style={{ color: "#C89B3C" }} />
          <h2 className="text-lg font-bold text-ink">Tactile &amp; Live Reactivity</h2>
          <p className="text-xs text-ink-subtle leading-relaxed">
            Results update instantly as you adjust sliders or type numbers. No submit buttons,
            no page reloads, and visual charts for every calculation.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-ink-border shadow-card flex flex-col gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-600" />
          <h2 className="text-lg font-bold text-ink">100% Client-Side Privacy</h2>
          <p className="text-xs text-ink-subtle leading-relaxed">
            Your financial data remains strictly in your browser. No server storage, no mandatory
            account logins, and no tracking cookies.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-ink-border shadow-card flex flex-col gap-2">
          <Calculator className="w-6 h-6 text-indigo-600" />
          <h2 className="text-lg font-bold text-ink">Engineered Precision</h2>
          <p className="text-xs text-ink-subtle leading-relaxed">
            All calculations use verified financial compounding math and display numbers in clear
            tabular monospace figures.
          </p>
        </div>
      </div>
    </div>
  );
}
