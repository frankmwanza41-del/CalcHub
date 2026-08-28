"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, Check, Shield } from "lucide-react";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("calchub_cookie_consent");
      if (!consent) {
        // Delay slightly for smooth page load
        const timer = setTimeout(() => setIsVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore localStorage access errors if restricted
    }
  }, []);

  const handleConsent = (type: "accepted" | "declined") => {
    try {
      localStorage.setItem("calchub_cookie_consent", type);
    } catch {
      // Ignore
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      id="cookie-consent-banner"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 animate-slide-up"
    >
      <div className="bg-slate-900/95 backdrop-blur-md text-white p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-elevated flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-accent-500/20 text-accent-400 flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Cookie Preferences
              </h3>
              <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
                We use essential and anonymized analytics cookies to support calculators and display non-intrusive ads.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleConsent("declined")}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Dismiss cookie notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800 text-[11px]">
          <Link
            href="/about"
            className="text-accent-400 hover:underline inline-flex items-center gap-1 font-medium"
          >
            <Shield className="w-3 h-3" />
            <span>Privacy Policy</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleConsent("declined")}
              className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 font-semibold transition-colors min-h-[36px] flex items-center"
            >
              Essential Only
            </button>
            <button
              onClick={() => handleConsent("accepted")}
              className="px-3.5 py-1.5 rounded-lg bg-accent-500 hover:bg-accent-400 text-slate-950 font-bold transition-all shadow-glow-gold flex items-center gap-1.5 min-h-[36px]"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Accept</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
