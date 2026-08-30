import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { CATEGORIES } from "@/data/categories";
import { LoanRepaymentCalculator } from "@/components/calculators/LoanRepaymentCalculator";
import { CompoundInterestCalculator } from "@/components/calculators/CompoundInterestCalculator";
import { CurrencyConverterCalculator } from "@/components/calculators/CurrencyConverterCalculator";
import { SavingsGoalCalculator } from "@/components/calculators/SavingsGoalCalculator";
import { BudgetPlannerCalculator } from "@/components/calculators/BudgetPlannerCalculator";
import { DebtPayoffCalculator } from "@/components/calculators/DebtPayoffCalculator";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { RetirementCalculator } from "@/components/calculators/RetirementCalculator";
import { InvestmentReturnCalculator } from "@/components/calculators/InvestmentReturnCalculator";
import { SalaryTaxCalculator } from "@/components/calculators/SalaryTaxCalculator";
import { PercentageCalculator } from "@/components/calculators/PercentageCalculator";
import { TipSplitCalculator } from "@/components/calculators/TipSplitCalculator";
import { CalculatorCard } from "@/components/common/CalculatorCard";
import { CalculatorPageActions } from "@/components/common/CalculatorPageActions";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { AdSlot } from "@/components/common/AdSlot";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { CalculatorSkeleton } from "@/components/common/CalculatorSkeleton";
import type { Metadata } from "next";
import { BookOpen, HelpCircle, ArrowRight } from "lucide-react";

const COMPONENT_REGISTRY: Record<string, React.ComponentType> = {
  "loan-repayment": LoanRepaymentCalculator,
  "compound-interest": CompoundInterestCalculator,
  "currency-converter": CurrencyConverterCalculator,
  "savings-goal": SavingsGoalCalculator,
  "budget-planner": BudgetPlannerCalculator,
  "debt-payoff": DebtPayoffCalculator,
  "mortgage-calculator": MortgageCalculator,
  "retirement-calculator": RetirementCalculator,
  "investment-return": InvestmentReturnCalculator,
  "salary-tax": SalaryTaxCalculator,
  "percentage-calculator": PercentageCalculator,
  "tip-split": TipSplitCalculator,
};

export async function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) return {};

  return {
    title: `${calc.title} — Any Currency`,
    description: calc.description,
    keywords: calc.keywords,
    alternates: {
      canonical: `/calculator/${calc.slug}`,
    },
    openGraph: {
      title: `${calc.title} — Any Currency`,
      description: calc.description,
      type: "website",
      url: `/calculator/${calc.slug}`,
      siteName: "CalcHub",
    },
    twitter: {
      card: "summary_large_image",
      title: `${calc.title} — Any Currency`,
      description: calc.description,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) return notFound();

  const category = CATEGORIES.find((c) => c.id === calc.category);
  const CalculatorComponent = COMPONENT_REGISTRY[calc.id] || LoanRepaymentCalculator;

  const relatedCalculators = CALCULATORS.filter((c) =>
    calc.relatedCalculatorIds.includes(c.id)
  );

  // SEO Schemas
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: calc.title,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    description: calc.description,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "https://calc-hub-kohl.vercel.app"}/calculator/${calc.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "https://calc-hub-kohl.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category?.title || "Calculators",
        item: `${process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "https://calc-hub-kohl.vercel.app"}/category/${category?.slug || "loans-debt"}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: calc.shortTitle,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calc.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
      <JsonLd schema={appSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />

      <Breadcrumbs
        items={[
          { label: category?.title || "Calculators", href: `/category/${category?.slug}` },
          { label: calc.shortTitle },
        ]}
      />

      {/* Page Heading Title & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            {calc.title}
          </h1>
          <p className="text-sm text-ink-subtle max-w-3xl leading-relaxed">
            {calc.description}
          </p>
        </div>
        <CalculatorPageActions calcTitle={calc.title} />
      </div>

      {/* Interactive Calculator Widget */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-ink-border shadow-card">
        <React.Suspense fallback={<CalculatorSkeleton />}>
          <CalculatorComponent />
        </React.Suspense>
      </section>

      {/* Server-Rendered SEO Content: How it works & Formula */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hide-on-print no-print">
        <div className="lg:col-span-8 flex flex-col gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-ink-border shadow-sm">
          <div className="flex items-center gap-2 text-ink font-bold text-lg pb-3 border-b border-ink-border">
            <BookOpen className="w-5 h-5" style={{ color: "#1B2A4A" }} />
            <h2>How This Calculation Works</h2>
          </div>

          <p className="text-sm text-ink-muted leading-relaxed">
            {calc.howItWorks.description}
          </p>

          {calc.howItWorks.formula && (
            <div
              className="p-4 rounded-2xl font-mono text-xs sm:text-sm font-bold flex flex-col gap-1"
              style={{ background: "#1B2A4A", color: "#fff", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <span className="text-[10px] uppercase tracking-wider" style={{ color: "#C89B3C" }}>
                Mathematical Formula
              </span>
              <code>{calc.formulaSummary}</code>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold text-ink uppercase tracking-wider">
              Step-by-Step Methodology
            </h3>
            <ol className="list-decimal list-inside text-xs sm:text-sm text-ink-muted flex flex-col gap-2 leading-relaxed">
              {calc.howItWorks.steps.map((step, idx) => (
                <li key={idx} className="pl-1">
                  <span className="font-semibold text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {calc.howItWorks.example && (
            <div className="p-4 rounded-2xl bg-paper-dark border border-ink-border text-xs sm:text-sm flex flex-col gap-1.5">
              <span className="font-bold text-ink text-xs uppercase tracking-wider">
                Practical Calculation Example
              </span>
              <p className="font-mono text-ink-muted">
                <strong>Input:</strong> {calc.howItWorks.example.input}
              </p>
              <p className="font-mono font-bold" style={{ color: "#1B2A4A" }}>
                <strong>Output:</strong> {calc.howItWorks.example.output}
              </p>
              <p className="text-ink-subtle text-xs mt-1">
                {calc.howItWorks.example.explanation}
              </p>
            </div>
          )}
        </div>

        {/* FAQs Sidebar + Ad */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-3xl border border-ink-border shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 text-ink font-bold text-lg pb-3 border-b border-ink-border">
              <HelpCircle className="w-5 h-5" style={{ color: "#1B2A4A" }} />
              <h2>Frequently Asked Questions</h2>
            </div>

            <FaqAccordion items={calc.faqs} allowMultiple={true} />
          </div>

          {/* Sidebar Ad */}
          <AdSlot id="ad-calculator-sidebar" format="rectangle" />
        </div>
      </section>

      {/* Related Calculators */}
      {relatedCalculators.length > 0 && (
        <section className="flex flex-col gap-4 mt-4 hide-on-print no-print">
          <ScrollReveal>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-ink">Related Financial Calculators</h2>
              <Link
                href="/calculators"
                className="text-xs font-bold flex items-center gap-1 text-brand-700 hover:text-brand-500 hover:translate-x-0.5 transition-all"
              >
                <span>Explore catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCalculators.map((r, index) => (
              <ScrollReveal key={r.id} delay={index * 50} distance={14}>
                <CalculatorCard calc={r} />
              </ScrollReveal>
            ))}
          </div>

          {/* Related/Footer Ad */}
          <ScrollReveal delay={120}>
            <AdSlot id="ad-related-footer" format="footer-wide" className="mt-2" />
          </ScrollReveal>
        </section>
      )}
    </div>
  );
}
