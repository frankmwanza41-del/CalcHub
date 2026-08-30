import React from "react";
import Link from "next/link";
import { CALCULATORS, getFeaturedCalculators } from "@/data/calculators";
import { CATEGORIES } from "@/data/categories";
import { CalculatorCard } from "@/components/common/CalculatorCard";
import { CategoryTile } from "@/components/common/CategoryTile";
import { JsonLd } from "@/components/common/JsonLd";
import { CurrencySelector } from "@/components/common/CurrencySelector";
import { AdSlot } from "@/components/common/AdSlot";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { StatCounter } from "@/components/common/StatCounter";
import { ShieldCheck, Zap, Globe, ArrowRight, Activity } from "lucide-react";

export default function HomePage() {
  const featuredCalculators = getFeaturedCalculators();

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "https://calc-hub-kohl.vercel.app";

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CalcHub",
    url: baseUrl,
    description:
      "Fast, modern, multi-currency financial calculators for loan repayment, compound interest, mortgage, savings, tax, and budget planning across 50+ world currencies.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/calculators?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CalcHub",
    url: baseUrl,
    logo: `${baseUrl}/icon.png`,
    description:
      "Global multi-currency financial calculation tools for loans, mortgages, investments, retirement, and cash flow planning.",
    sameAs: [],
  };

  return (
    <div className="flex flex-col gap-16 pb-16">
      <JsonLd schema={websiteSchema} />
      <JsonLd schema={organizationSchema} />

      {/* ─── Hero Section with Visual Depth & Ambient Motion ─── */}
      <section className="relative overflow-hidden pt-16 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900">
        {/* Abstract Precision Dot Grid & Coordinate Lines */}
        <div className="absolute inset-0 bg-hero-grid pointer-events-none opacity-60" />
        <div className="absolute inset-0 bg-hero-lines pointer-events-none opacity-40" />

        {/* Ambient Drifting Glow Orbs (Subtle, Slow, Pure CSS) */}
        <div
          className="absolute -top-12 right-1/4 w-[460px] h-[460px] rounded-full blur-[100px] pointer-events-none opacity-25 animate-hero-drift-1"
          style={{ background: "radial-gradient(circle, #2e51ac 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-16 left-1/4 w-[380px] h-[380px] rounded-full blur-[90px] pointer-events-none opacity-15 animate-hero-drift-2"
          style={{ background: "radial-gradient(circle, #C89B3C 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full blur-[80px] pointer-events-none opacity-15 animate-hero-drift-3"
          style={{ background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)" }}
        />

        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6 relative z-10">
          {/* HEADING — Crisp, high-contrast typography */}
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
          <div className="flex flex-wrap items-center justify-center gap-3 p-2.5 rounded-2xl shadow-elevated mt-1 bg-white/5 backdrop-blur-md border border-white/12 hover:border-white/20 transition-all">
            <span className="text-xs text-slate-300 font-semibold px-2">Select Your Currency:</span>
            <CurrencySelector />
          </div>

          {/* CTA row with tactile lift */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <Link
              href="/calculators"
              id="hero-cta-explore"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-accent-500 hover:bg-accent-400 text-brand-950 shadow-glow-gold hover:shadow-glow-gold-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
            >
              <span>Explore All Calculators</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/calculator/loan-repayment-calculator"
              id="hero-cta-loan"
              className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/8 hover:bg-white/15 border border-white/18 hover:border-white/30 text-slate-100 hover:text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
            >
              Try Loan Repayment
            </Link>
          </div>

          {/* Live Quick Stats Strip with Count-Up */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl pt-6 mt-4 border-t border-white/10">
            <div className="flex flex-col items-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-white">
                <StatCounter end={50} suffix="+" duration={700} />
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                World Currencies
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-accent-400">
                <StatCounter end={12} suffix="+" duration={600} />
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                Precision Tools
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-emerald-400">
                <StatCounter end={100} suffix="%" duration={750} />
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                Client-Side Private
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-blue-300">
                &lt; 1ms
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                Live Calculations
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Hero Leaderboard Ad Slot ─── */}
      <ScrollReveal delay={80} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-8">
        <AdSlot id="ad-hero-leaderboard" format="leaderboard" />
      </ScrollReveal>

      {/* ─── Featured Calculators Grid with Staggered Scroll-Reveal ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-ink">Featured Calculators</h2>
              <p className="text-xs text-ink-subtle mt-1">Most popular multi-currency financial tools</p>
            </div>
            <Link
              href="/calculators"
              className="text-xs font-bold flex items-center gap-1 text-brand-700 hover:text-brand-500 hover:translate-x-0.5 transition-all"
            >
              <span>View all tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCalculators.map((calc, index) => (
            <ScrollReveal key={calc.id} delay={index * 50} distance={14}>
              <CalculatorCard calc={calc} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Categories Grid with Staggered Scroll-Reveal ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-ink">Browse by Category</h2>
            <p className="text-xs text-ink-subtle mt-1">Select a category to find specialized financial calculators</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, index) => {
            const count = CALCULATORS.filter((c) => c.category === cat.id).length;
            return (
              <ScrollReveal key={cat.id} delay={index * 35} distance={12}>
                <CategoryTile category={cat} count={count} />
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ─── Trust & Reassurance Pillars ─── */}
      <ScrollReveal distance={16} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="p-8 sm:p-12 rounded-3xl text-white shadow-elevated grid grid-cols-1 md:grid-cols-3 gap-8 bg-gradient-to-br from-brand-900 via-brand-850 to-brand-900 border border-brand-800/80 relative overflow-hidden">
          {/* Subtle ambient highlight */}
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-15"
            style={{ background: "radial-gradient(circle, #2e51ac 0%, transparent 70%)" }}
          />

          <div className="flex flex-col gap-3 relative z-10">
            <div
              className="p-3 rounded-xl w-fit"
              style={{ background: "rgba(200,155,60,0.15)" }}
            >
              <Globe className="w-6 h-6" style={{ color: "#C89B3C" }} />
            </div>
            <h3 className="text-lg font-bold text-white">50+ Global Currencies</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              No hardcoded symbols. Every calculator reformats live using Intl locale rules
              for USD, EUR, GBP, JPY, CAD, AUD, ZAR, INR, ZMW, NGN, and 40+ more.
            </p>
          </div>

          <div className="flex flex-col gap-3 relative z-10">
            <div
              className="p-3 rounded-xl w-fit"
              style={{ background: "rgba(46, 81, 172, 0.30)" }}
            >
              <Zap className="w-6 h-6 text-blue-300" />
            </div>
            <h3 className="text-lg font-bold text-white">Instant Tactile Calculations</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Results update live as you drag sliders or type numbers. No submit buttons,
              no page reloads, and interactive data visualization for every tool.
            </p>
          </div>

          <div className="flex flex-col gap-3 relative z-10">
            <div
              className="p-3 rounded-xl w-fit"
              style={{ background: "rgba(16,185,129,0.15)" }}
            >
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero Clutter &amp; Private</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              100% client-side calculations. No tracking cookies, no popups, no dark
              patterns, and no account required to save or share scenarios.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
