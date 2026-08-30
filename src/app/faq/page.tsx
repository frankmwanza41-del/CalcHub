import React from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { AdSlot } from "@/components/common/AdSlot";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — CalcHub",
  description:
    "Find answers to common questions regarding financial formulas, currency switching, mortgage PITI, compound interest, and privacy.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions — CalcHub",
    description:
      "Find answers to common questions regarding financial formulas, currency switching, mortgage PITI, compound interest, and privacy.",
    url: "/faq",
    type: "website",
    siteName: "CalcHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions — CalcHub",
    description:
      "Find answers to common questions regarding financial formulas, currency switching, mortgage PITI, compound interest, and privacy.",
  },
};

const GENERAL_FAQS = [
  {
    question: "Are these calculators completely free to use?",
    answer: "Yes, 100% free with no account creation or subscription required.",
  },
  {
    question: "How do I switch the active currency?",
    answer:
      "Click the currency selector button in the top right header navigation bar to choose from over 50+ world currencies including ZMW, NGN, KES, and more.",
  },
  {
    question: "Can I save or share a specific calculator scenario?",
    answer:
      "Yes! Simply click the 'Share Scenario' button inside any calculator widget or copy the page URL. Your input values are encoded into the link.",
  },
  {
    question: "Are my financial numbers saved on any server?",
    answer:
      "No. All calculations run strictly client-side inside your browser for complete privacy.",
  },
  {
    question: "How accurate are the loan amortization and mortgage calculations?",
    answer:
      "Calculations follow standard financial compounding formulas. Official bank figures may vary slightly due to minor regional rounding conventions or specific fee structures.",
  },
  {
    question: "Does the Currency Converter use live exchange rates?",
    answer:
      "Yes. The Currency Converter fetches live mid-market rates cached hourly from our backend proxy covering over 150+ world currencies (including USD, EUR, GBP, ZMW, NGN, KES, ZAR, and more). You can also manually adjust or override the exchange rate at any time.",
  },
];

export default function FAQPage() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://calc-hub-kohl.vercel.app";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GENERAL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
        name: "FAQ",
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      {/* FAQPage + BreadcrumbList JSON-LD Structured Data preserved for SEO */}
      <JsonLd schema={faqSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <Breadcrumbs items={[{ label: "FAQ" }]} />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-ink-subtle">
          Everything you need to know about CalcHub formulas, currencies, and privacy.
        </p>
      </div>

      {/* Content Ad */}
      <AdSlot id="ad-faq-content" format="leaderboard" />

      {/* Expandable Accordion (UX Essential #8) */}
      <section aria-label="Frequently Asked Questions list">
        <FaqAccordion items={GENERAL_FAQS} allowMultiple={true} />
      </section>
    </div>
  );
}

