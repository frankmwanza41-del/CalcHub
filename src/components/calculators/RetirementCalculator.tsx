"use client";

import React, { useState, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";

export function RetirementCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();

  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retireAge, setRetireAge] = useState<number>(65);
  const [currentSavings, setCurrentSavings] = useState<number>(25000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(750);
  const [expectedReturn, setExpectedReturn] = useState<number>(7.0);
  const [inflationRate, setInflationRate] = useState<number>(2.5);

  const calculation = useMemo(() => {
    const yearsToRetire = Math.max(1, retireAge - currentAge);
    const months = yearsToRetire * 12;
    const realReturnRate = (expectedReturn - inflationRate) / 100 / 12;

    let balance = currentSavings;
    let nominalBalance = currentSavings;
    const nominalReturnRate = expectedReturn / 100 / 12;

    const timelineData = [];

    for (let m = 1; m <= months; m++) {
      balance += balance * realReturnRate + monthlyContribution;
      nominalBalance += nominalBalance * nominalReturnRate + monthlyContribution;

      if (m % 12 === 0 || m === months) {
        const age = currentAge + Math.ceil(m / 12);
        timelineData.push({
          name: `Age ${age}`,
          "Real Purchasing Power": Math.round(balance),
          "Nominal Nest Egg": Math.round(nominalBalance),
        });
      }
    }

    // 4% Safe withdrawal rule
    const monthlyIncomeCapacity = (balance * 0.04) / 12;

    return {
      yearsToRetire,
      finalRealNestEgg: balance,
      finalNominalNestEgg: nominalBalance,
      monthlyIncomeCapacity,
      timelineData,
    };
  }, [currentAge, retireAge, currentSavings, monthlyContribution, expectedReturn, inflationRate]);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Retirement Plan Parameters
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <SliderInput
              label="Current Age"
              value={currentAge}
              onChange={setCurrentAge}
              min={18}
              max={80}
              step={1}
            />
            <SliderInput
              label="Target Retirement Age"
              value={retireAge}
              onChange={setRetireAge}
              min={currentAge + 1}
              max={90}
              step={1}
            />
          </div>

          <SliderInput
            label="Current Retirement Savings"
            value={currentSavings}
            onChange={setCurrentSavings}
            min={0}
            max={1000000}
            step={5000}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Monthly Contribution"
            value={monthlyContribution}
            onChange={setMonthlyContribution}
            min={0}
            max={10000}
            step={50}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Expected Investment Return (APY)"
            value={expectedReturn}
            onChange={setExpectedReturn}
            min={1}
            max={15}
            step={0.5}
            suffix="%"
          />

          <SliderInput
            label="Estimated Inflation Rate"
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
            Retirement Nest Egg Projection
          </h3>

          <ResultSummaryCard
            label="Inflation-Adjusted Nest Egg (Real Today Value)"
            value={formatAmount(calculation.finalRealNestEgg)}
            subtitle={`Nominal Nest Egg at age ${retireAge}: ${formatAmount(calculation.finalNominalNestEgg)}`}
            isPrimary={true}
            badgeText={`${calculation.yearsToRetire} Years Until Retirement`}
            badgeVariant="emerald"
          />

          <ResultSummaryCard
            label="Safe Monthly Retirement Drawdown (4% Rule)"
            value={formatAmount(calculation.monthlyIncomeCapacity)}
            subtitle="Estimated monthly income capacity in retirement"
          />
        </div>
      </div>

      <ResultsChart
        type="area"
        seriesData={calculation.timelineData}
        dataKeys={[
          { key: "Real Purchasing Power", name: "Inflation-Adjusted Value", color: "#3F7A5E" },
          { key: "Nominal Nest Egg", name: "Nominal Balance", color: "#1B2A4A" },
        ]}
        xAxisKey="name"
        title="Retirement Accumulation Trajectory"
        height={320}
      />
    </div>
  );
}
