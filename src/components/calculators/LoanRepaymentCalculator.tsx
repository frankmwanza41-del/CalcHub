"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";
import { AmortizationTable } from "@/components/common/AmortizationTable";
import { calculateLoanRepayment } from "@/lib/math/amortization";
import { useUrlParams } from "@/hooks/useUrlParams";
import { Sparkles, ArrowRight, Share2 } from "lucide-react";

export function LoanRepaymentCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();
  const { getParamNumber, setParams } = useUrlParams();

  // Inputs with URL sync initializers
  const [principal, setPrincipal] = useState<number>(() => getParamNumber("amount", 250000));
  const [interestRate, setInterestRate] = useState<number>(() => getParamNumber("rate", 6.5));
  const [termYears, setTermYears] = useState<number>(() => getParamNumber("term", 30));
  const [extraPayment, setExtraPayment] = useState<number>(() => getParamNumber("extra", 0));

  const [copied, setCopied] = useState<boolean>(false);

  // Sync to URL when inputs change
  useEffect(() => {
    setParams({
      amount: principal,
      rate: interestRate,
      term: termYears,
      extra: extraPayment > 0 ? extraPayment : "",
    });
  }, [principal, interestRate, termYears, extraPayment, setParams]);

  // Baseline calculation (without extra payments)
  const baseResult = useMemo(() => {
    return calculateLoanRepayment(principal, interestRate, termYears, 0);
  }, [principal, interestRate, termYears]);

  // Actual calculation (with extra payments)
  const actualResult = useMemo(() => {
    return calculateLoanRepayment(principal, interestRate, termYears, extraPayment);
  }, [principal, interestRate, termYears, extraPayment]);

  // Interest and time saved by extra payments
  const interestSaved = Math.max(0, baseResult.totalInterest - actualResult.totalInterest);
  const monthsSaved = Math.max(0, baseResult.payoffMonths - actualResult.payoffMonths);
  const yearsSaved = (monthsSaved / 12).toFixed(1);

  // Donut data: Principal vs Interest
  const donutData = useMemo(() => {
    return [
      { name: "Principal Amount", value: Math.round(principal), color: "#3F7A5E" }, // brand green
      { name: "Total Interest Paid", value: Math.round(actualResult.totalInterest), color: "#B4432F" }, // accent red
    ];
  }, [principal, actualResult.totalInterest]);

  // Area chart data: Amortization timeline over years
  const seriesData = useMemo(() => {
    return actualResult.yearlySchedule.map((item) => ({
      name: `Yr ${item.year}`,
      "Remaining Balance": Math.round(item.endingBalance),
      "Cumulative Principal": Math.round(principal - item.endingBalance),
    }));
  }, [actualResult.yearlySchedule, principal]);

  const copyShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const resultSummaryText = `Loan Repayment Summary: ${formatAmount(actualResult.monthlyPayment + extraPayment)}/month for ${termYears} years. (Principal: ${formatAmount(principal)}, Rate: ${interestRate}%, Total Interest: ${formatAmount(actualResult.totalInterest)})`;

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Top Header Bar inside widget */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 text-white shadow-elevated hide-on-print no-print">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Live Loan Calculator</h2>
            <p className="text-xs text-slate-400">
              Updates in real-time across all 45+ supported global currencies
            </p>
          </div>
        </div>

        {/* Calculator Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-copy-result-loan"
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                navigator.clipboard.writeText(resultSummaryText);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all active:scale-95 min-h-[38px]"
            title="Copy formatted result summary"
          >
            {copied ? (
              <>
                <span className="text-emerald-400 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <span>Copy Result</span>
              </>
            )}
          </button>

          <button
            id="btn-copy-link-loan"
            type="button"
            onClick={copyShareLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all active:scale-95 min-h-[38px]"
            title="Copy shareable link"
          >
            <Share2 className="w-3.5 h-3.5 text-brand-400" />
            <span>Copy Link</span>
          </button>

          <button
            id="btn-print-loan"
            type="button"
            onClick={() => typeof window !== "undefined" && window.print()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all active:scale-95 min-h-[38px]"
            title="Print calculation breakdown and amortization schedule"
          >
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Inputs Left, Results Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs Column */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Loan Parameters
          </h3>

          <SliderInput
            label="Loan Amount / Principal"
            value={principal}
            onChange={setPrincipal}
            min={1000}
            max={2000000}
            step={1000}
            prefix={currencySymbol}
            presets={[
              { label: "50k", value: 50000 },
              { label: "150k", value: 150000 },
              { label: "300k", value: 300000 },
              { label: "500k", value: 500000 },
            ]}
          />

          <SliderInput
            label="Annual Interest Rate"
            value={interestRate}
            onChange={setInterestRate}
            min={0.1}
            max={25.0}
            step={0.1}
            suffix="%"
            presets={[
              { label: "3.5%", value: 3.5 },
              { label: "5.0%", value: 5.0 },
              { label: "6.5%", value: 6.5 },
              { label: "8.0%", value: 8.0 },
              { label: "10.0%", value: 10.0 },
            ]}
          />

          <SliderInput
            label="Loan Term Duration"
            value={termYears}
            onChange={setTermYears}
            min={1}
            max={40}
            step={1}
            suffix="Years"
            presets={[
              { label: "5 yrs", value: 5 },
              { label: "10 yrs", value: 10 },
              { label: "15 yrs", value: 15 },
              { label: "20 yrs", value: 20 },
              { label: "30 yrs", value: 30 },
            ]}
          />

          <SliderInput
            label="Extra Monthly Principal Payment"
            value={extraPayment}
            onChange={setExtraPayment}
            min={0}
            max={5000}
            step={25}
            prefix={currencySymbol}
            helpText="Additional money paid directly toward principal balance each month"
            presets={[
              { label: "0", value: 0 },
              { label: "+50", value: 50 },
              { label: "+100", value: 100 },
              { label: "+250", value: 250 },
              { label: "+500", value: 500 },
            ]}
          />
        </div>

        {/* Right Summary Metrics & Visuals Column */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Calculation Summary
          </h3>

          {/* Primary Monthly Payment Card */}
          <ResultSummaryCard
            label="Required Monthly Payment"
            value={formatAmount(actualResult.monthlyPayment + extraPayment)}
            subtitle={
              extraPayment > 0
                ? `Base ${formatAmount(actualResult.monthlyPayment)} + ${formatAmount(extraPayment)} Extra`
                : `Fixed for ${termYears} years (${actualResult.payoffMonths} total payments)`
            }
            isPrimary={true}
            badgeText={extraPayment > 0 ? "Accelerated Payoff" : "Standard Schedule"}
            badgeVariant="emerald"
          />

          {/* Secondary Metric Grid */}
          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Total Principal"
              value={formatAmount(principal)}
              subtitle="Original borrowed amount"
            />
            <ResultSummaryCard
              label="Total Interest Paid"
              value={formatAmount(actualResult.totalInterest)}
              subtitle={`${((actualResult.totalInterest / principal) * 100).toFixed(1)}% of original loan`}
            />
          </div>

          {/* Extra Savings Banner if applicable */}
          {extraPayment > 0 && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 flex items-center justify-between gap-3 animate-fade-in">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
                  Accelerated Savings Impact
                </span>
                <p className="text-sm font-extrabold text-amber-950 mt-0.5">
                  Saves {formatAmount(interestSaved)} in interest & finishes {yearsSaved} years early!
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-amber-700 shrink-0" />
            </div>
          )}

          {/* Donut Breakdown Chart */}
          <ResultsChart
            type="donut"
            donutData={donutData}
            title="Loan Breakdown (Principal vs Interest)"
            subtitle="Visual composition of total lifetime payments"
            height={260}
          />
        </div>
      </div>

      {/* Amortization Timeline Area Chart */}
      <ResultsChart
        type="area"
        seriesData={seriesData}
        dataKeys={[{ key: "Remaining Balance", name: "Remaining Loan Balance", color: "#1B2A4A" }]}
        xAxisKey="name"
        title="Amortization Balance Over Time"
        subtitle="Watch your loan balance decrease to zero as payments progress"
        height={300}
      />

      {/* Monthly & Annual Amortization Table */}
      <AmortizationTable
        monthlySchedule={actualResult.amortizationSchedule}
        yearlySchedule={actualResult.yearlySchedule}
      />
    </div>
  );
}
