"use client";

import React, { useState } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";

export function TipSplitCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();

  const [billAmount, setBillAmount] = useState<number>(180);
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [peopleCount, setPeopleCount] = useState<number>(4);

  const tipAmount = (billAmount * tipPercent) / 100;
  const totalBill = billAmount + tipAmount;
  const perPersonShare = peopleCount > 0 ? totalBill / peopleCount : totalBill;

  const donutData = [
    { name: "Bill Subtotal", value: billAmount, color: "#1B2A4A" },
    { name: `Tip (${tipPercent}%)`, value: tipAmount, color: "#C89B3C" },
  ];

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Bill & Group Parameters
          </h3>

          <SliderInput
            label="Total Bill Subtotal"
            value={billAmount}
            onChange={setBillAmount}
            min={10}
            max={2000}
            step={5}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Tip Percentage"
            value={tipPercent}
            onChange={setTipPercent}
            min={0}
            max={40}
            step={1}
            suffix="%"
            presets={[
              { label: "10%", value: 10 },
              { label: "15%", value: 15 },
              { label: "18%", value: 18 },
              { label: "20%", value: 20 },
              { label: "25%", value: 25 },
            ]}
          />

          <SliderInput
            label="Number of People Splitting"
            value={peopleCount}
            onChange={setPeopleCount}
            min={1}
            max={30}
            step={1}
            suffix="People"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Per-Person Share
          </h3>

          <ResultSummaryCard
            label="Cost Per Person"
            value={formatAmount(perPersonShare)}
            subtitle={`Includes ${formatAmount(peopleCount > 0 ? tipAmount / peopleCount : 0)} tip per person`}
            isPrimary={true}
            badgeText={`Split ${peopleCount} Ways`}
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Total Tip Amount"
              value={formatAmount(tipAmount)}
              subtitle={`${tipPercent}% of subtotal`}
            />
            <ResultSummaryCard
              label="Total Final Bill"
              value={formatAmount(totalBill)}
              subtitle="Bill + Tip total"
            />
          </div>

          <ResultsChart
            type="donut"
            title="Bill vs Tip Breakdown"
            subtitle="Proportional split of overall bill"
            height={260}
            donutData={donutData}
          />
        </div>
      </div>
    </div>
  );
}
