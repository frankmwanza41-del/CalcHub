"use client";

import React, { useState } from "react";
import { Share2, Printer, Check } from "lucide-react";

interface CalculatorPageActionsProps {
  calcTitle: string;
}

export function CalculatorPageActions({ calcTitle }: CalculatorPageActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="flex items-center gap-2 hide-on-print">
      <button
        id="btn-page-copy-link"
        type="button"
        onClick={handleCopyLink}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-700 text-xs font-semibold border border-slate-200 shadow-xs transition-all active:scale-95 min-h-[38px]"
        title={`Copy shareable link for ${calcTitle}`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-600 font-bold">Link Copied!</span>
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5 text-slate-500" />
            <span>Copy Link</span>
          </>
        )}
      </button>

      <button
        id="btn-page-print"
        type="button"
        onClick={handlePrint}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-700 text-xs font-semibold border border-slate-200 shadow-xs transition-all active:scale-95 min-h-[38px]"
        title="Print or Save as PDF"
      >
        <Printer className="w-3.5 h-3.5 text-slate-500" />
        <span>Print / Save PDF</span>
      </button>
    </div>
  );
}
