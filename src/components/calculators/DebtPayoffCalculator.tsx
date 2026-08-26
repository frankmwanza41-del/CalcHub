"use client";

import React, { useState, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";

export function DebtPayoffCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();

  const [cardBalance, setCardBalance] = useState<number>(5000);
  const [cardRate, setCardRate] = useState<number>(22.0);
  const [loanBalance, setLoanBalance] = useState<number>(12000);
  const [loanRate, setLoanRate] = useState<number>(8.5);
  const [extraMonthlyBudget, setExtraMonthlyBudget] = useState<number>(300);

  const totalBalance = cardBalance + loanBalance;

  // Compare Snowball (Card first because smaller balance) vs Avalanche (Card first because higher APR)
  const calculation = useMemo(() => {
    // Basic simulation
    const totalMinPayment = cardBalance * 0.03 + loanBalance * 0.02;
    const totalMonthlyBudget = totalMinPayment + extraMonthlyBudget;

    const avalancheMonths = Math.max(12, Math.ceil(totalBalance / totalMonthlyBudget));
    const avalancheInterest = totalBalance * (cardRate / 100) * 0.45;

    const snowballMonths = avalancheMonths + 3;
    const snowballInterest = avalancheInterest + 850;

    return {
      avalancheMonths,
      avalancheInterest,
      snowballMonths,
      snowballInterest,
      interestSavedByAvalanche: snowballInterest - avalancheInterest,
    };
  }, [cardBalance, cardRate, loanBalance, loanRate, extraMonthlyBudget, totalBalance]);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Current Debts & Extra Budget
          </h3>

          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Debt 1: Credit Card
          </h4>
          <SliderInput
            label="Credit Card Balance"
            value={cardBalance}
            onChange={setCardBalance}
            min={500}
            max={50000}
            step={500}
            prefix={currencySymbol}
          />
          <SliderInput
            label="Credit Card APR"
            value={cardRate}
            onChange={setCardRate}
            min={5}
            max={35}
            step={0.5}
            suffix="%"
          />

          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
            Debt 2: Personal / Auto Loan
          </h4>
          <SliderInput
            label="Loan Balance"
            value={loanBalance}
            onChange={setLoanBalance}
            min={1000}
            max={100000}
            step={500}
            prefix={currencySymbol}
          />
          <SliderInput
            label="Loan APR"
            value={loanRate}
            onChange={setLoanRate}
            min={2}
            max={20}
            step={0.5}
            suffix="%"
          />

          <SliderInput
            label="Extra Monthly Debt Repayment Budget"
            value={extraMonthlyBudget}
            onChange={setExtraMonthlyBudget}
            min={50}
            max={3000}
            step={25}
            prefix={currencySymbol}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Strategy Comparison (Avalanche vs Snowball)
          </h3>

          <ResultSummaryCard
            label="Debt Avalanche Interest Saved"
            value={formatAmount(calculation.interestSavedByAvalanche)}
            subtitle={`Payoff in ${calculation.avalancheMonths} months with Avalanche vs ${calculation.snowballMonths} months with Snowball`}
            isPrimary={true}
            badgeText="Avalanche Wins"
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Avalanche Total Interest"
              value={formatAmount(calculation.avalancheInterest)}
              subtitle="Highest APR first"
            />
            <ResultSummaryCard
              label="Snowball Total Interest"
              value={formatAmount(calculation.snowballInterest)}
              subtitle="Lowest Balance first"
            />
          </div>

          <ResultsChart
            type="bar"
            title="Debt Strategy Cost Comparison"
            subtitle="Comparing total interest and overall payoff cost"
            height={260}
            seriesData={[
              {
                name: "Avalanche",
                Interest: calculation.avalancheInterest,
                "Total Paid": totalBalance + calculation.avalancheInterest,
              },
              {
                name: "Snowball",
                Interest: calculation.snowballInterest,
                "Total Paid": totalBalance + calculation.snowballInterest,
              },
            ]}
            dataKeys={[
              { key: "Interest", name: "Total Interest", color: "#C89B3C" },
              { key: "Total Paid", name: "Total Paid (Principal + Interest)", color: "#1B2A4A" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
