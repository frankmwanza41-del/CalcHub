"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";
import { useUrlParams } from "@/hooks/useUrlParams";
import { Target } from "lucide-react";

export function SavingsGoalCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();
  const { getParamNumber, setParams } = useUrlParams();

  const [targetGoal, setTargetGoal] = useState<number>(() => getParamNumber("goal", 50000));
  const [initialDeposit, setInitialDeposit] = useState<number>(() => getParamNumber("initial", 5000));
  const [years, setYears] = useState<number>(() => getParamNumber("years", 5));
  const [annualReturn, setAnnualReturn] = useState<number>(() => getParamNumber("rate", 5.0));

  useEffect(() => {
    setParams({
      goal: targetGoal,
      initial: initialDeposit,
      years,
      rate: annualReturn,
    });
  }, [targetGoal, initialDeposit, years, annualReturn, setParams]);

  const calculation = useMemo(() => {
    const months = Math.round(years * 12);
    const r = annualReturn / 100 / 12;

    const remainingGoal = Math.max(0, targetGoal - initialDeposit);

    let requiredMonthly = 0;
    if (r > 0) {
      const fvFactor = (Math.pow(1 + r, months) - 1) / r;
      const initialFv = initialDeposit * Math.pow(1 + r, months);
      const neededFromContributions = targetGoal - initialFv;
      requiredMonthly = neededFromContributions / fvFactor;
    } else {
      requiredMonthly = remainingGoal / months;
    }

    if (isNaN(requiredMonthly) || requiredMonthly < 0) requiredMonthly = 0;

    const monthlyData: { name: string; "Balance Accumulated": number; "Target Goal": number }[] = [];
    let currentBalance = initialDeposit;

    for (let m = 1; m <= months; m++) {
      currentBalance += currentBalance * r + requiredMonthly;
      if (m % 6 === 0 || m === months) {
        monthlyData.push({
          name: `Mo ${m}`,
          "Balance Accumulated": Math.round(currentBalance),
          "Target Goal": targetGoal,
        });
      }
    }

    return {
      requiredMonthly,
      totalOutofPocket: initialDeposit + requiredMonthly * months,
      interestContributed: Math.max(0, targetGoal - (initialDeposit + requiredMonthly * months)),
      monthlyData,
    };
  }, [targetGoal, initialDeposit, years, annualReturn]);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Savings Target Inputs
          </h3>

          <SliderInput
            label="Target Savings Goal"
            value={targetGoal}
            onChange={setTargetGoal}
            min={1000}
            max={1000000}
            step={1000}
            prefix={currencySymbol}
            presets={[
              { label: "10k", value: 10000 },
              { label: "25k", value: 25000 },
              { label: "50k", value: 50000 },
              { label: "100k", value: 100000 },
            ]}
          />

          <SliderInput
            label="Starting Deposit"
            value={initialDeposit}
            onChange={setInitialDeposit}
            min={0}
            max={targetGoal}
            step={500}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Timeframe to Reach Goal"
            value={years}
            onChange={setYears}
            min={1}
            max={30}
            step={1}
            suffix="Years"
            presets={[
              { label: "1 yr", value: 1 },
              { label: "3 yrs", value: 3 },
              { label: "5 yrs", value: 5 },
              { label: "10 yrs", value: 10 },
            ]}
          />

          <SliderInput
            label="Expected APY Interest Rate"
            value={annualReturn}
            onChange={setAnnualReturn}
            min={0}
            max={15}
            step={0.5}
            suffix="%"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Required Contribution Summary
          </h3>

          <ResultSummaryCard
            label="Required Monthly Deposit"
            value={formatAmount(calculation.requiredMonthly)}
            subtitle={`Save every month for ${years} years to reach ${formatAmount(targetGoal)}`}
            isPrimary={true}
            badgeText="Target Roadmap"
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Your Total Deposits"
              value={formatAmount(calculation.totalOutofPocket)}
              subtitle="Out-of-pocket savings"
            />
            <ResultSummaryCard
              label="Interest Earned Growth"
              value={formatAmount(calculation.interestContributed)}
              subtitle="Interest reducing your workload"
            />
          </div>

          <ResultsChart
            type="area"
            seriesData={calculation.monthlyData}
            dataKeys={[
              { key: "Balance Accumulated", name: "Savings Accumulation", color: "#3F7A5E" },
              { key: "Target Goal", name: "Target Goal Line", color: "#C89B3C" },
            ]}
            xAxisKey="name"
            title="Goal Accumulation Trajectory"
            height={260}
          />
        </div>
      </div>
    </div>
  );
}
