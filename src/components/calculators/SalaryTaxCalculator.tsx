"use client";

import React, { useState, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";
import { COUNTRY_TAX_PRESETS } from "@/data/taxPresets";
import { Globe } from "lucide-react";

export function SalaryTaxCalculator() {
  const { currency: globalCurrency, formatAmount, currencySymbol } = useCurrency();

  // Find matching preset for the active currency, fallback to US
  const initialPreset = useMemo(() => {
    const match = COUNTRY_TAX_PRESETS.find((p) => p.currencyCode === globalCurrency.code);
    return match ? match.id : "us-single";
  }, [globalCurrency.code]);

  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPreset);
  const [grossSalary, setGrossSalary] = useState<number>(75000);
  const [payFrequency, setPayFrequency] = useState<"annual" | "monthly" | "biweekly">("annual");

  React.useEffect(() => {
    const match = COUNTRY_TAX_PRESETS.find((p) => p.currencyCode === globalCurrency.code);
    if (match) {
      setSelectedPresetId(match.id);
    }
  }, [globalCurrency.code]);

  // Custom manual bracket states
  const [customTaxRate, setCustomTaxRate] = useState<number>(20.0);
  const [customSocialRate, setCustomSocialRate] = useState<number>(5.0);

  const activePreset = COUNTRY_TAX_PRESETS.find((p) => p.id === selectedPresetId);

  const calculation = useMemo(() => {
    let annualIncome = grossSalary;
    if (payFrequency === "monthly") annualIncome = grossSalary * 12;
    if (payFrequency === "biweekly") annualIncome = grossSalary * 26;

    let incomeTax = 0;
    let socialSecurity = 0;

    if (selectedPresetId === "custom" || !activePreset) {
      incomeTax = annualIncome * (customTaxRate / 100);
      socialSecurity = annualIncome * (customSocialRate / 100);
    } else {
      const taxableBase = Math.max(0, annualIncome - activePreset.standardDeduction);

      let prevLimit = 0;
      for (const bracket of activePreset.taxBrackets) {
        if (taxableBase <= prevLimit) break;
        const upperLimit = bracket.upTo !== null ? bracket.upTo : taxableBase;
        const taxableChunk = Math.min(taxableBase - prevLimit, upperLimit - prevLimit);
        if (taxableChunk > 0) {
          incomeTax += taxableChunk * bracket.rate;
        }
        if (bracket.upTo === null) break;
        prevLimit = bracket.upTo;
      }

      socialSecurity = annualIncome * (activePreset.socialSecurityRate + activePreset.medicaidOrHealthRate);
    }

    const totalDeductions = incomeTax + socialSecurity;
    const netAnnual = Math.max(0, annualIncome - totalDeductions);
    const effectiveTaxRate = annualIncome > 0 ? (totalDeductions / annualIncome) * 100 : 0;

    const netMonthly = netAnnual / 12;
    const netBiweekly = netAnnual / 26;

    return {
      annualIncome,
      incomeTax,
      socialSecurity,
      totalDeductions,
      netAnnual,
      netMonthly,
      netBiweekly,
      effectiveTaxRate,
    };
  }, [grossSalary, payFrequency, selectedPresetId, activePreset, customTaxRate, customSocialRate]);

  const donutData = [
    { name: "Net Take-Home Pay", value: Math.round(calculation.netAnnual), color: "#3F7A5E" },
    { name: "Income Tax", value: Math.round(calculation.incomeTax), color: "#B4432F" },
    { name: "Social Contributions", value: Math.round(calculation.socialSecurity), color: "#C89B3C" },
  ];

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Country Preset & Gross Salary
          </h3>

          <div className="flex flex-col gap-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-brand-600" />
              Select Country Tax Profile
            </label>
            <select
              value={selectedPresetId}
              onChange={(e) => setSelectedPresetId(e.target.value)}
              className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-bold text-sm text-slate-900"
            >
              {COUNTRY_TAX_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.flag} {p.country} ({p.currencyCode})
                </option>
              ))}
              <option value="custom">🌐 Custom / Manual Bracket Entry</option>
            </select>
          </div>

          <div className="flex items-center p-1 bg-slate-200/70 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setPayFrequency("annual")}
              className={`flex-1 py-1.5 rounded-lg transition-all ${payFrequency === "annual" ? "bg-white text-slate-900 shadow-sm font-bold" : "text-slate-600"}`}
            >
              Annual Salary
            </button>
            <button
              onClick={() => setPayFrequency("monthly")}
              className={`flex-1 py-1.5 rounded-lg transition-all ${payFrequency === "monthly" ? "bg-white text-slate-900 shadow-sm font-bold" : "text-slate-600"}`}
            >
              Monthly Pay
            </button>
            <button
              onClick={() => setPayFrequency("biweekly")}
              className={`flex-1 py-1.5 rounded-lg transition-all ${payFrequency === "biweekly" ? "bg-white text-slate-900 shadow-sm font-bold" : "text-slate-600"}`}
            >
              Bi-Weekly Pay
            </button>
          </div>

          <SliderInput
            label={`Gross Salary (${payFrequency})`}
            value={grossSalary}
            onChange={setGrossSalary}
            min={1000}
            max={500000}
            step={1000}
            prefix={currencySymbol}
          />

          {selectedPresetId === "custom" && (
            <div className="flex flex-col gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <span className="text-xs font-bold text-amber-900">Custom Bracket Rates</span>
              <SliderInput
                label="Custom Income Tax Rate"
                value={customTaxRate}
                onChange={setCustomTaxRate}
                min={0}
                max={50}
                step={1}
                suffix="%"
              />
              <SliderInput
                label="Custom Social Contribution Rate"
                value={customSocialRate}
                onChange={setCustomSocialRate}
                min={0}
                max={25}
                step={0.5}
                suffix="%"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Pay Stub & Take-Home Summary
          </h3>

          <ResultSummaryCard
            label="Net Monthly Take-Home Pay"
            value={formatAmount(calculation.netMonthly)}
            subtitle={`Annual Take-Home: ${formatAmount(calculation.netAnnual)} | Bi-weekly: ${formatAmount(calculation.netBiweekly)}`}
            isPrimary={true}
            badgeText={`${calculation.effectiveTaxRate.toFixed(1)}% Effective Tax`}
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Total Income Tax"
              value={formatAmount(calculation.incomeTax)}
              subtitle="Progressive tax brackets"
            />
            <ResultSummaryCard
              label="Social Security & Insurance"
              value={formatAmount(calculation.socialSecurity)}
              subtitle="Mandatory contributions"
            />
          </div>

          <ResultsChart
            type="donut"
            donutData={donutData}
            title="Salary Distribution"
            height={260}
          />
        </div>
      </div>
    </div>
  );
}
