"use client";

import React, { useState, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";

export function InvestmentReturnCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();

  const [initialInvestment, setInitialInvestment] = useState<number>(20000);
  const [endValue, setEndValue] = useState<number>(50000);
  const [durationYears, setDurationYears] = useState<number>(10);
  const [inflationRate, setInflationRate] = useState<number>(2.5);

  const calculation = useMemo(() => {
    const totalGain = Math.max(0, endValue - initialInvestment);
    const roiPercentage = initialInvestment > 0 ? (totalGain / initialInvestment) * 100 : 0;

    const cagr = durationYears > 0 && initialInvestment > 0
      ? (Math.pow(endValue / initialInvestment, 1 / durationYears) - 1) * 100
      : 0;

    const realCagr = cagr - inflationRate;
    const realEndValue = endValue / Math.pow(1 + inflationRate / 100, durationYears);

    // Multi-year trajectory projection
    const seriesData = Array.from({ length: durationYears + 1 }, (_, year) => {
      const nominalVal =
        initialInvestment * Math.pow(1 + cagr / 100, year);
      const realVal =
        initialInvestment * Math.pow(1 + (cagr - inflationRate) / 100, year);
      return {
        name: `Yr ${year}`,
        Principal: initialInvestment,
        "Nominal Value": Math.round(nominalVal),
        "Real (Inflation-Adjusted)": Math.round(realVal),
      };
    });

    return {
      totalGain,
      roiPercentage,
      cagr,
      realCagr,
      realEndValue,
      seriesData,
    };
  }, [initialInvestment, endValue, durationYears, inflationRate]);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Investment Performance Inputs
          </h3>

          <SliderInput
            label="Initial Investment Principal"
            value={initialInvestment}
            onChange={setInitialInvestment}
            min={1000}
            max={500000}
            step={1000}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Ending Portfolio Value"
            value={endValue}
            onChange={setEndValue}
            min={initialInvestment}
            max={2000000}
            step={5000}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Investment Duration"
            value={durationYears}
            onChange={setDurationYears}
            min={1}
            max={40}
            step={1}
            suffix="Years"
          />

          <SliderInput
            label="Inflation Adjustment Rate"
            value={inflationRate}
            onChange={setInflationRate}
            min={0}
            max={10}
            step={0.5}
            suffix="%"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            ROI & CAGR Metrics
          </h3>

          <ResultSummaryCard
            label="Compound Annual Growth Rate (CAGR)"
            value={`${calculation.cagr.toFixed(2)}% / yr`}
            subtitle={`Real Inflation-Adjusted CAGR: ${calculation.realCagr.toFixed(2)}%`}
            isPrimary={true}
            badgeText={`+${calculation.roiPercentage.toFixed(1)}% Total ROI`}
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Total Nominal Profit"
              value={formatAmount(calculation.totalGain)}
              subtitle="Unadjusted gain"
            />
            <ResultSummaryCard
              label="Real Purchasing Power"
              value={formatAmount(calculation.realEndValue)}
              subtitle="Adjusted for inflation"
            />
          </div>

          <ResultsChart
            type="area"
            title="Portfolio Growth Trajectory"
            subtitle="Principal vs Nominal vs Real Purchasing Power"
            height={260}
            seriesData={calculation.seriesData}
            dataKeys={[
              { key: "Nominal Value", name: "Nominal Value", color: "#C89B3C" },
              { key: "Real (Inflation-Adjusted)", name: "Real Value", color: "#3F7A5E" },
              { key: "Principal", name: "Initial Principal", color: "#1B2A4A" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
