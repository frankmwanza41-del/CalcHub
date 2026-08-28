"use client";

import React, { useState } from "react";
import { Copy, Check, Share2, Printer } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalculatorActionBarProps {
  resultSummaryText?: string;
  className?: string;
}

export function CalculatorActionBar({
  resultSummaryText,
  className,
}: CalculatorActionBarProps) {
  const [resultCopied, setResultCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyResult = () => {
    if (typeof window === "undefined" || !resultSummaryText) return;
    navigator.clipboard.writeText(resultSummaryText);
    setResultCopied(true);
    setTimeout(() => setResultCopied(false), 2000);
  };

  const handleCopyLink = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-slate-900 text-white shadow-elevated border border-slate-800",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-slate-300">Calculator Actions:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {resultSummaryText && (
          <button
            id="btn-copy-result"
            type="button"
            onClick={handleCopyResult}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all active:scale-95 min-h-[38px]"
            title="Copy formatted result summary"
          >
            {resultCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">Result Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-accent-400" />
                <span>Copy Result</span>
              </>
            )}
          </button>
        )}

        <button
          id="btn-copy-link"
          type="button"
          onClick={handleCopyLink}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all active:scale-95 min-h-[38px]"
          title="Copy shareable calculator link"
        >
          {linkCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-bold">Link Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-brand-400" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <button
          id="btn-print-calculator"
          type="button"
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all active:scale-95 min-h-[38px]"
          title="Print or Save calculation schedule as PDF"
        >
          <Printer className="w-3.5 h-3.5 text-slate-300" />
          <span>Print / PDF</span>
        </button>
      </div>
    </div>
  );
}
