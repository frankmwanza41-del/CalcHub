"use client";

import React from "react";
import Link from "next/link";
import { useCurrency } from "@/context/CurrencyContext";
import { CATEGORIES } from "@/data/categories";
import { Calculator, ShieldCheck, Globe, Heart } from "lucide-react";
import { NewsletterForm } from "@/components/common/NewsletterForm";

export function SiteFooter() {
  const { currency } = useCurrency();

  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 mt-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-slate-950 font-bold shadow-glow">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                Calc<span className="text-brand-400">Hub</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              CalcHub is a fast, modern global finance calculator suite offering 12+ tactile financial calculators operating across 45+ world currencies. Clean math, live interactive charts, zero clutter.
            </p>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 w-fit text-xs text-slate-300">
              <Globe className="w-3.5 h-3.5 text-brand-400" />
              <span>
                Active Currency: <strong className="text-white font-mono">{currency.code} ({currency.symbol})</strong>
              </span>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Calculator Categories
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="text-slate-400 hover:text-white transition-colors py-0.5"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal / Company Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Platform & Legal
            </h4>
            <div className="flex flex-col gap-1.5 text-xs text-slate-400">
              <Link href="/calculators" className="hover:text-white transition-colors">
                Calculator Directory
              </Link>
              <Link href="/about" className="hover:text-white transition-colors">
                About & Precision
              </Link>
              <Link href="/faq" className="hover:text-white transition-colors">
                FAQs
              </Link>
            </div>
          </div>

          {/* Newsletter Signup (UX Essential #7) */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Stay Updated
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get notified whenever new multi-currency calculators and features launch.
            </p>
            <NewsletterForm variant="dark" />
          </div>
        </div>

        {/* Disclaimer Notice */}
        <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 text-slate-400 text-[11px] leading-relaxed mb-8 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-200 font-bold block mb-0.5">
              Financial Disclaimer & Precision Notice:
            </strong>
            All calculations provided on CalcHub are for educational, informational, and illustrative purposes only. They do not constitute official financial, legal, tax, or mortgage advice. Actual interest rates, loan terms, taxes, and fees depend on specific financial institution underwriting and country regulations.
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CalcHub Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with precision for global financial clarity</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
}
