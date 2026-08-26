"use client";

import React, { useState, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";
import { PieChart, CheckCircle2, AlertCircle } from "lucide-react";

export function BudgetPlannerCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();

  const [income, setIncome] = useState<number>(4500);
  const [housing, setHousing] = useState<number>(1400);
  const [utilitiesFood, setUtilitiesFood] = useState<number>(750);
  const [transportDebt, setTransportDebt] = useState<number>(500);
  const [lifestyleWants, setLifestyleWants] = useState<number>(900);

  const totalNeeds = housing + utilitiesFood + transportDebt;
  const totalWants = lifestyleWants;

  const actualSavings = Math.max(0, income - (totalNeeds + totalWants));

  const needsPercent = ((totalNeeds / income) * 100).toFixed(1);
  const wantsPercent = ((totalWants / income) * 100).toFixed(1);
  const savingsPercent = ((actualSavings / income) * 100).toFixed(1);

  const donutData = [
    { name: `Needs (${needsPercent}%)`, value: totalNeeds, color: "#1B2A4A" },
    { name: `Wants (${wantsPercent}%)`, value: totalWants, color: "#C89B3C" },
    { name: `Savings/Debt (${savingsPercent}%)`, value: actualSavings, color: "#3F7A5E" },
  ];

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Monthly Income & Expenses
          </h3>

          <SliderInput
            label="Net Monthly Take-Home Income"
            value={income}
            onChange={setIncome}
            min={1000}
            max={30000}
            step={100}
            prefix={currencySymbol}
          />

          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
            Needs (Essentials — Recommended 50%)
          </h4>

          <SliderInput
            label="Housing (Rent / Mortgage / Taxes)"
            value={housing}
            onChange={setHousing}
            min={0}
            max={income}
            step={50}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Utilities, Groceries & Healthcare"
            value={utilitiesFood}
            onChange={setUtilitiesFood}
            min={0}
            max={income}
            step={50}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Transportation & Minimum Debt Payments"
            value={transportDebt}
            onChange={setTransportDebt}
            min={0}
            max={income}
            step={50}
            prefix={currencySymbol}
          />

          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
            Wants (Lifestyle — Recommended 30%)
          </h4>

          <SliderInput
            label="Dining, Subscriptions & Entertainment"
            value={lifestyleWants}
            onChange={setLifestyleWants}
            min={0}
            max={income}
            step={50}
            prefix={currencySymbol}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            50/30/20 Budget Breakdown
          </h3>

          <ResultSummaryCard
            label="Available Monthly Savings / Surplus"
            value={formatAmount(actualSavings)}
            subtitle={`Your actual savings rate is ${savingsPercent}% of net income`}
            isPrimary={true}
            badgeText={parseFloat(savingsPercent) >= 20 ? "Healthy Budget" : "Savings Under 20%"}
            badgeVariant={parseFloat(savingsPercent) >= 20 ? "emerald" : "amber"}
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Total Essential Needs"
              value={formatAmount(totalNeeds)}
              subtitle={`${needsPercent}% of income (Goal: ≤ 50%)`}
            />
            <ResultSummaryCard
              label="Total Lifestyle Wants"
              value={formatAmount(totalWants)}
              subtitle={`${wantsPercent}% of income (Goal: ≤ 30%)`}
            />
          </div>

          <ResultsChart
            type="donut"
            donutData={donutData}
            title="Monthly Cash Flow Allocation"
            height={260}
          />
        </div>
      </div>
    </div>
  );
}
