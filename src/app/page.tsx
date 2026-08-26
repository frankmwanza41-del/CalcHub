import React from "react";
import Link from "next/link";
import { CALCULATORS, getFeaturedCalculators } from "@/data/calculators";
import { CATEGORIES } from "@/data/categories";
import { CalculatorCard } from "@/components/common/CalculatorCard";
import { CategoryTile } from "@/components/common/CategoryTile";
import { JsonLd } from "@/components/common/JsonLd";
import { CurrencySelector } from "@/components/common/CurrencySelector";
import { AdSlot } from "@/components/common/AdSlot";
import { ShieldCheck, Zap, Globe, ArrowRight } from "lucide-react";

export default function HomePage() {
  const featuredCalculators = getFeaturedCalculators();

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CalcHub",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    description:
      "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 50+ world currencies.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/calculators?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="flex flex-col gap-16 pb-16">
      <JsonLd schema={websiteSchema} />

      {/* ─── Hero Section ─── */}
      <section
        className="relative overflow-hidden pt-16 pb-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "#1B2A4A" }}
      >
        {/* Subtle radial glow — navy-on-navy, no garish colours */}
        <div
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ background: "radial-gradient(circle, #2e51ac 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-15"
          style={{ background: "radial-gradient(circle, #C89B3C 0%, transparent 70%)" }}
        />

        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6 relative z-10">
          {/* HEADING — solid white, no gradient text */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.08]">
            Global Finance Calculators
            <br />
            <span className="text-white">Engineered for Precision</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Instant, live-updating financial calculators for loan repayment, compound growth,
            mortgage PITI, tax, and budgeting. Works in any currency, any country.
          </p>

          {/* Currency Bar */}
          <div
            className="flex flex-wrap items-center justify-center gap-3 p-2.5 rounded-2xl shadow-elevated mt-2"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <span className="text-xs text-slate-400 font-semibold px-2">Select Your Currency:</span>
            <CurrencySelector />
          </div>

          {/* CTA row */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <Link
              href="/calculators"
              id="hero-cta-explore"
              className="px-6 py-3.5 rounded-xl font-bold text-sm shadow-glow-gold transition-all flex items-center gap-2 text-brand-900"
              style={{ backgroundColor: "#C89B3C" }}
            >
              <span>Explore All Calculators</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/calculator/loan-repayment-calculator"
              id="hero-cta-loan"
              className="px-6 py-3.5 rounded-xl font-semibold text-sm transition-all"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "#e2e8f0",
              }}
            >
              Try Loan Repayment
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Hero Leaderboard Ad Slot ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-8">
        <AdSlot id="ad-hero-leaderboard" format="leaderboard" />
      </div>

      {/* ─── Featured Calculators Grid ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-ink">Featured Calculators</h2>
            <p className="text-xs text-ink-subtle mt-1">Most popular multi-currency financial tools</p>
          </div>
          <Link
            href="/calculators"
            className="text-xs font-bold flex items-center gap-1 transition-colors"
            style={{ color: "#1B2A4A" }}
          >
            <span>View all tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCalculators.map((calc) => (
            <CalculatorCard key={calc.id} calc={calc} />
          ))}
        </div>
      </section>

      {/* ─── Categories Grid ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-ink">Browse by Category</h2>
          <p className="text-xs text-ink-subtle mt-1">Select a category to find specialized financial calculators</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const count = CALCULATORS.filter((c) => c.category === cat.id).length;
            return <CategoryTile key={cat.id} category={cat} count={count} />;
          })}
        </div>
      </section>

      {/* ─── Trust & Reassurance Pillars ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          className="p-8 sm:p-12 rounded-3xl text-white shadow-elevated grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ backgroundColor: "#1B2A4A" }}
        >
          <div className="flex flex-col gap-3">
            <div
              className="p-3 rounded-xl w-fit"
              style={{ background: "rgba(200,155,60,0.15)" }}
            >
              <Globe className="w-6 h-6" style={{ color: "#C89B3C" }} />
            </div>
            <h3 className="text-lg font-bold text-white">50+ Global Currencies</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No hardcoded symbols. Every calculator reformats live using Intl locale rules
              for USD, EUR, GBP, JPY, CAD, AUD, ZAR, INR, ZMW, NGN, and 40+ more.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div
              className="p-3 rounded-xl w-fit"
              style={{ background: "rgba(46, 81, 172, 0.30)" }}
            >
              <Zap className="w-6 h-6 text-blue-300" />
            </div>
            <h3 className="text-lg font-bold text-white">Instant Tactile Calculations</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Results update live as you drag sliders or type numbers. No submit buttons,
              no page reloads, and interactive data visualization for every tool.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div
              className="p-3 rounded-xl w-fit"
              style={{ background: "rgba(16,185,129,0.15)" }}
            >
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero Clutter &amp; Private</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              100% client-side calculations. No tracking cookies, no popups, no dark
              patterns, and no account required to save or share scenarios.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
