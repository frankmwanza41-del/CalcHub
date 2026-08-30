"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";
import { useUrlParams } from "@/hooks/useUrlParams";
import { TrendingUp } from "lucide-react";

export function CompoundInterestCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();
  const { getParamNumber, setParams } = useUrlParams();

  const [principal, setPrincipal] = useState<number>(() => getParamNumber("principal", 10000));
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(() => getParamNumber("monthly", 500));
  const [annualRate, setAnnualRate] = useState<number>(() => getParamNumber("rate", 8.0));
  const [years, setYears] = useState<number>(() => getParamNumber("years", 20));

  useEffect(() => {
    setParams({
      principal,
      monthly: monthlyDeposit,
      rate: annualRate,
      years,
    });
  }, [principal, monthlyDeposit, annualRate, years, setParams]);

  const calculation = useMemo(() => {
    const months = Math.round(years * 12);
    const r = annualRate / 100 / 12;

    let balance = principal;
    let totalInvested = principal;
    let totalInterest = 0;

    const yearlyData: { name: string; "Principal Invested": number; "Interest Earned": number; "Total Balance": number }[] = [];

    for (let m = 1; m <= months; m++) {
      const interestThisMonth = balance * r;
      balance += interestThisMonth + monthlyDeposit;
      totalInvested += monthlyDeposit;
      totalInterest += interestThisMonth;

      if (m % 12 === 0 || m === months) {
        const yr = Math.ceil(m / 12);
        yearlyData.push({
          name: `Yr ${yr}`,
          "Principal Invested": Math.round(totalInvested),
          "Interest Earned": Math.round(totalInterest),
          "Total Balance": Math.round(balance),
        });
      }
    }

    return {
      finalBalance: balance,
      totalInvested,
      totalInterest,
      yearlyData,
    };
  }, [principal, monthlyDeposit, annualRate, years]);

  const donutData = useMemo(() => {
    return [
      { name: "Total Principal Invested", value: Math.round(calculation.totalInvested), color: "#3F7A5E" },
      { name: "Total Interest Earned", value: Math.round(calculation.totalInterest), color: "#C89B3C" },
    ];
  }, [calculation]);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Savings & Investment Growth Inputs
          </h3>

          <SliderInput
            label="Initial Deposit / Starting Principal"
            value={principal}
            onChange={setPrincipal}
            min={0}
            max={500000}
            step={500}
            prefix={currencySymbol}
            presets={[
              { label: "1k", value: 1000 },
              { label: "10k", value: 10000 },
              { label: "50k", value: 50000 },
              { label: "100k", value: 100000 },
            ]}
          />

          <SliderInput
            label="Regular Monthly Contribution"
            value={monthlyDeposit}
            onChange={setMonthlyDeposit}
            min={0}
            max={10000}
            step={50}
            prefix={currencySymbol}
            presets={[
              { label: "100", value: 100 },
              { label: "250", value: 250 },
              { label: "500", value: 500 },
              { label: "1,000", value: 1000 },
            ]}
          />

          <SliderInput
            label="Expected Annual Return Rate (APY)"
            value={annualRate}
            onChange={setAnnualRate}
            min={0.5}
            max={20.0}
            step={0.5}
            suffix="%"
            presets={[
              { label: "4%", value: 4 },
              { label: "6%", value: 6 },
              { label: "8%", value: 8 },
              { label: "10%", value: 10 },
              { label: "12%", value: 12 },
            ]}
          />

          <SliderInput
            label="Investment Timeframe"
            value={years}
            onChange={setYears}
            min={1}
            max={40}
            step={1}
            suffix="Years"
            presets={[
              { label: "5 yrs", value: 5 },
              { label: "10 yrs", value: 10 },
              { label: "20 yrs", value: 20 },
              { label: "30 yrs", value: 30 },
            ]}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Growth Projection Summary
          </h3>

          <ResultSummaryCard
            label="Future Investment Balance"
            value={formatAmount(calculation.finalBalance)}
            subtitle={`After ${years} years at ${annualRate}% return`}
            isPrimary={true}
            badgeText={`+${((calculation.totalInterest / calculation.totalInvested) * 100).toFixed(0)}% Growth`}
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Total Principal Invested"
              value={formatAmount(calculation.totalInvested)}
              subtitle="Out-of-pocket deposits"
            />
            <ResultSummaryCard
              label="Total Compound Interest"
              value={formatAmount(calculation.totalInterest)}
              subtitle="Earned interest multiplier"
            />
          </div>

          <ResultsChart
            type="donut"
            donutData={donutData}
            title="Portfolio Composition"
            subtitle="Principal vs Interest Breakdown"
            height={260}
          />
        </div>
      </div>

      <ResultsChart
        type="area"
        seriesData={calculation.yearlyData}
        dataKeys={[
          { key: "Total Balance", name: "Total Portfolio Value", color: "#1B2A4A" },
          { key: "Principal Invested", name: "Total Deposited", color: "#8296ce" },
        ]}
        xAxisKey="name"
        title="Exponential Growth Timeline"
        subtitle="Watch your money grow exponentially over time"
        height={320}
      />
    </div>
  );
}
