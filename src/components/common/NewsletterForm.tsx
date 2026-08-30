"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  className?: string;
  variant?: "dark" | "light";
}

export function NewsletterForm({ className, variant = "dark" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (val: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(val.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your email address.");
      return;
    }

    if (!validateEmail(email)) {
      setStatus("error");
      setErrorMessage("That doesn't look like a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(data?.error || "Couldn't complete subscription. Please try again.");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage("Couldn't complete subscription. Please check your network and try again.");
    }
  };

  return (
    <div className={cn("flex flex-col gap-2 w-full", className)}>
      {status === "success" ? (
        <div
          role="status"
          className={cn(
            "p-4 rounded-xl border flex items-center gap-3 animate-fade-in",
            variant === "dark"
              ? "bg-emerald-950/40 border-emerald-800/80 text-emerald-300"
              : "bg-emerald-50 border-emerald-200 text-emerald-800"
          )}
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-xs leading-relaxed">
            <strong className="block font-bold">You&apos;re subscribed!</strong>
            <span>We&apos;ll send you occasional updates on new financial calculators.</span>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Mail
                className={cn(
                  "w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2",
                  variant === "dark" ? "text-slate-400" : "text-slate-400"
                )}
              />
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setErrorMessage("");
                  }
                }}
                disabled={status === "loading"}
                placeholder="Enter your email address..."
                aria-label="Email address for calculator updates"
                className={cn(
                  "w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all focus:outline-none focus:ring-2 min-h-[44px]",
                  variant === "dark"
                    ? "bg-slate-800/90 border border-slate-700 text-white placeholder:text-slate-400 focus:ring-accent-400 focus:bg-slate-800"
                    : "bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-brand-500",
                  status === "error" && "border-rose-500 focus:ring-rose-500"
                )}
              />
            </div>

            <button
              id="newsletter-submit"
              type="submit"
              disabled={status === "loading"}
              className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 min-h-[44px] bg-accent-500 hover:bg-accent-400 text-slate-950 shadow-glow-gold disabled:opacity-50 disabled:pointer-events-none active:scale-95 shrink-0"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Subscribing...</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {/* Inline Error Message */}
          {status === "error" && errorMessage && (
            <div
              role="alert"
              className="flex items-center gap-1.5 text-xs text-rose-400 font-medium animate-fade-in pl-1"
            >
              <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
