"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { CURRENCIES } from "@/data/currencies";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ArrowLeftRight, Globe, RefreshCw, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Shape of the /api/exchange-rates response
interface RatesResponse {
  base: string;
  rates: Record<string, number>;
  lastUpdated: string;
  cached: boolean;
  stale?: boolean;
  error?: string;
}

type FetchStatus = "idle" | "loading" | "success" | "error";

export function CurrencyConverterCalculator() {
  const { currency: globalCurrency } = useCurrency();

  const [fromCode, setFromCode] = useState<string>("USD");
  const [toCode, setToCode] = useState<string>(globalCurrency.code !== "USD" ? globalCurrency.code : "EUR");
  const [amount, setAmount] = useState<number>(1000);

  // Live rate from API; falls back to manual override
  const [liveRates, setLiveRates] = useState<Record<string, number> | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>("idle");
  const [isStale, setIsStale] = useState(false);
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  const fromCurr = useMemo(() => CURRENCIES.find((c) => c.code === fromCode) || CURRENCIES[0], [fromCode]);
  const toCurr = useMemo(() => CURRENCIES.find((c) => c.code === toCode) || CURRENCIES[1], [toCode]);

  // Derive live rate for current pair (both expressed relative to USD base)
  const liveRate = useMemo<number | null>(() => {
    if (!liveRates) return null;
    if (fromCode === "USD") return liveRates[toCode] ?? null;
    if (toCode === "USD") return liveRates[fromCode] ? 1 / liveRates[fromCode] : null;
    // Cross rate: from → USD → to
    const toUSD = liveRates[fromCode];
    const toTarget = liveRates[toCode];
    if (!toUSD || !toTarget) return null;
    return toTarget / toUSD;
  }, [liveRates, fromCode, toCode]);

  const effectiveRate = manualOverride !== null ? manualOverride : (liveRate ?? 1);
  const inverseRate = effectiveRate > 0 ? 1 / effectiveRate : 0;
  const convertedAmount = amount * effectiveRate;

  const fetchRates = useCallback(async () => {
    setFetchStatus("loading");
    try {
      const res = await fetch("/api/exchange-rates");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: RatesResponse = await res.json();
      if (data.error) throw new Error(data.error);
      setLiveRates(data.rates);
      setLastUpdated(data.lastUpdated);
      setIsStale(data.stale ?? false);
      setManualOverride(null); // reset override when live data arrives
      setFetchStatus("success");
    } catch {
      setFetchStatus("error");
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    void fetchRates();
  }, [fetchRates]);

  // When from/to changes after a successful fetch, reset the manual override
  useEffect(() => {
    if (fetchStatus === "success") setManualOverride(null);
  }, [fromCode, toCode, fetchStatus]);

  const swapCurrencies = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const matrixDenominations = [1, 10, 50, 100, 500, 1000, 5000];

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Exchange Parameters
          </h3>

          <div className="flex flex-col gap-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <label className="text-xs font-bold text-slate-700">Amount to Convert</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 font-mono font-bold text-sm">
                {fromCurr.symbol}
              </span>
              <input
                id="converter-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg font-mono font-bold text-slate-900 text-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
            <div className="sm:col-span-5 flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-700">From Currency</label>
              <select
                id="converter-from"
                value={fromCode}
                onChange={(e) => setFromCode(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-mono text-sm font-bold text-slate-900"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-1 flex justify-center py-2">
              <button
                id="converter-swap"
                type="button"
                onClick={swapCurrencies}
                className="p-2.5 rounded-full bg-brand-600 hover:bg-brand-500 text-white shadow-md transition-transform active:rotate-180"
                aria-label="Swap source and target currency"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="sm:col-span-5 flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-700">To Currency</label>
              <select
                id="converter-to"
                value={toCode}
                onChange={(e) => setToCode(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-mono text-sm font-bold text-slate-900"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Exchange Rate — live or manual */}
          <div className="flex flex-col gap-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-700">
                  Exchange Rate (1 {fromCode} =)
                </label>
                {fetchStatus === "loading" && (
                  <span className="flex items-center gap-1 text-[11px] text-slate-500">
                    <Loader2 className="w-3.5 h-3.5 text-brand-500 animate-spin" />
                    <span>Fetching...</span>
                  </span>
                )}
                {fetchStatus === "success" && !isStale && (
                  <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Live Rate</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-slate-500">
                  1 {toCode} = {inverseRate.toFixed(4)} {fromCode}
                </span>
                <button
                  id="converter-refresh"
                  type="button"
                  onClick={() => void fetchRates()}
                  disabled={fetchStatus === "loading"}
                  className="p-1 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-slate-200 disabled:opacity-40 transition-colors flex items-center gap-1 text-xs"
                  aria-label="Refresh exchange rate"
                  title="Fetch latest exchange rate"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", fetchStatus === "loading" && "animate-spin")} />
                  <span className="text-[10px] hidden sm:inline">Refresh</span>
                </button>
              </div>
            </div>

            <input
              id="converter-rate"
              type="number"
              step="0.0001"
              value={manualOverride !== null ? manualOverride : (liveRate !== null ? parseFloat(liveRate.toFixed(6)) : "")}
              onChange={(e) => setManualOverride(parseFloat(e.target.value) || 0)}
              placeholder={fetchStatus === "loading" ? "Fetching live rate…" : "Enter rate manually"}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg font-mono font-bold text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-brand-500"
            />

            {/* Error or Stale Data Visual State Banner (UX Essential #7) */}
            {fetchStatus === "error" && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2 animate-fade-in"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <strong className="block font-bold">Couldn&apos;t fetch live rates</strong>
                  <span>Showing last known cached rate{lastUpdated ? ` from ${lastUpdated}` : ""}. You can adjust the rate manually or retry.</span>
                </div>
                <button
                  onClick={() => void fetchRates()}
                  className="px-2 py-1 bg-rose-100 hover:bg-rose-200 rounded text-[11px] font-bold text-rose-900 shrink-0 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}

            {isStale && fetchStatus !== "error" && (
              <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2 animate-fade-in">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Showing cached rate (last updated {lastUpdated || "recently"}). Click refresh for latest market data.</span>
              </div>
            )}

            {fetchStatus === "success" && !isStale && lastUpdated && (
              <p className="text-[11px] text-slate-400 font-mono">
                Market rates updated: {lastUpdated}
              </p>
            )}

            {manualOverride !== null && (
              <p className="text-[11px] text-amber-700 font-semibold bg-amber-50 p-2 rounded-lg border border-amber-200 flex items-center justify-between">
                <span>Manual rate override active.</span>
                <button
                  onClick={() => setManualOverride(null)}
                  className="text-brand-700 hover:underline font-bold text-[11px]"
                >
                  Reset to Live Rate
                </button>
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Conversion Result
          </h3>

          <ResultSummaryCard
            label={`Converted Value (${toCode})`}
            value={`${toCurr.symbol}${convertedAmount.toLocaleString("en-US", { minimumFractionDigits: toCurr.digits, maximumFractionDigits: toCurr.digits })}`}
            subtitle={`${fromCurr.symbol}${amount.toLocaleString()} ${fromCode} at rate ${effectiveRate.toFixed(4)}`}
            isPrimary={true}
            badgeText={`${fromCode} → ${toCode}`}
            badgeVariant="emerald"
          />

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-brand-600" />
              Quick Denomination Matrix
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-bold">
                    <th className="py-2">{fromCode} Amount</th>
                    <th className="py-2 text-right">{toCode} Converted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {matrixDenominations.map((denom) => (
                    <tr key={denom} className="hover:bg-slate-50">
                      <td className="py-2 text-slate-800 font-bold">
                        {fromCurr.symbol}{denom.toLocaleString()}
                      </td>
                      <td className="py-2 text-right text-brand-700 font-extrabold">
                        {toCurr.symbol}{(denom * effectiveRate).toLocaleString("en-US", { minimumFractionDigits: toCurr.digits, maximumFractionDigits: toCurr.digits })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
