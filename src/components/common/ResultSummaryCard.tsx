"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";

interface ResultSummaryCardProps {
  label: string;
  value: string;
  subtitle?: string;
  badgeText?: string;
  badgeVariant?: "emerald" | "amber" | "slate" | "sky";
  isPrimary?: boolean;
  enableCopy?: boolean;
  copyText?: string;
  className?: string;
}

export function ResultSummaryCard({
  label,
  value,
  subtitle,
  badgeText,
  badgeVariant = "emerald",
  isPrimary = false,
  enableCopy = true,
  copyText,
  className,
}: ResultSummaryCardProps) {
  const [copied, setCopied] = useState(false);

  const badgeStyles = {
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    sky: "bg-sky-100 text-sky-800 border-sky-200",
  };

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    const textToCopy = copyText || `${label}: ${value}${subtitle ? ` (${subtitle})` : ""}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        "flex flex-col p-5 rounded-2xl border transition-all duration-200 shadow-sm relative overflow-hidden group",
        isPrimary
          ? "bg-slate-900 text-white border-slate-800 shadow-elevated"
          : "bg-white text-slate-900 border-slate-200/90 hover:border-slate-300",
        className
      )}
    >
      {isPrimary && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
      )}
      
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          className={cn(
            "text-xs uppercase font-bold tracking-wider",
            isPrimary ? "text-brand-300" : "text-slate-500"
          )}
        >
          {label}
        </span>

        <div className="flex items-center gap-1.5">
          {badgeText && (
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full text-[11px] font-bold border",
                badgeStyles[badgeVariant]
              )}
            >
              {badgeText}
            </span>
          )}

          {enableCopy && (
            <button
              onClick={handleCopy}
              aria-label={`Copy ${label} value`}
              className={cn(
                "p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all active:scale-95",
                isPrimary
                  ? "bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200"
              )}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="text-[10px] hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <div
        className={cn(
          "font-mono font-extrabold tracking-tight my-1 break-words",
          isPrimary ? "text-3xl sm:text-4xl text-white" : "text-2xl sm:text-3xl text-slate-900"
        )}
      >
        {value}
      </div>

      {subtitle && (
        <p
          className={cn(
            "text-xs font-medium mt-1",
            isPrimary ? "text-slate-400" : "text-slate-500"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
