"use client";

import React, { useState, useMemo } from "react";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";

export function PercentageCalculator() {
  const [mode, setMode] = useState<"discount" | "percentOf" | "percentChange">("discount");

  // Mode 1: What is X% of Y?
  const [percentValue, setPercentValue] = useState<number>(15);
  const [ofValue, setOfValue] = useState<number>(250);

  // Mode 2: Percentage Change (From X to Y)
  const [fromValue, setFromValue] = useState<number>(100);
  const [toValue, setToValue] = useState<number>(135);

  // Mode 3: Discount & Tax
  const [originalPrice, setOriginalPrice] = useState<number>(150);
  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [taxPercent, setTaxPercent] = useState<number>(8);

  const mode1Result = (percentValue / 100) * ofValue;

  const mode2Diff = toValue - fromValue;
  const mode2Percent = fromValue !== 0 ? (mode2Diff / fromValue) * 100 : 0;

  const discountAmount = (originalPrice * discountPercent) / 100;
  const discountedPrice = Math.max(0, originalPrice - discountAmount);
  const taxAmount = (discountedPrice * taxPercent) / 100;
  const finalPrice = discountedPrice + taxAmount;

  const discountDonutData = [
    { name: "Discounted Price", value: parseFloat(discountedPrice.toFixed(2)), color: "#1B2A4A" },
    { name: "Discount Savings", value: parseFloat(discountAmount.toFixed(2)), color: "#3F7A5E" },
    { name: "Sales Tax", value: parseFloat(taxAmount.toFixed(2)), color: "#C89B3C" },
  ];

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center p-1 bg-slate-200/80 rounded-xl text-xs font-semibold max-w-md">
        <button
          onClick={() => setMode("discount")}
          className={`flex-1 py-2 rounded-lg transition-all ${mode === "discount" ? "bg-white text-slate-900 shadow-sm font-bold" : "text-slate-600"}`}
        >
          Discount & Tax
        </button>
        <button
          onClick={() => setMode("percentOf")}
          className={`flex-1 py-2 rounded-lg transition-all ${mode === "percentOf" ? "bg-white text-slate-900 shadow-sm font-bold" : "text-slate-600"}`}
        >
          X% of Y
        </button>
        <button
          onClick={() => setMode("percentChange")}
          className={`flex-1 py-2 rounded-lg transition-all ${mode === "percentChange" ? "bg-white text-slate-900 shadow-sm font-bold" : "text-slate-600"}`}
        >
          % Increase / Decrease
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {mode === "discount" && (
          <>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
                Discount & Sales Tax Inputs
              </h3>
              <SliderInput
                label="Original Item Price"
                value={originalPrice}
                onChange={setOriginalPrice}
                min={1}
                max={10000}
                step={5}
              />
              <SliderInput
                label="Discount Percentage"
                value={discountPercent}
                onChange={setDiscountPercent}
                min={0}
                max={90}
                step={1}
                suffix="%"
              />
              <SliderInput
                label="Sales Tax Percentage"
                value={taxPercent}
                onChange={setTaxPercent}
                min={0}
                max={25}
                step={0.5}
                suffix="%"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
                Final Checkout Price
              </h3>
              <ResultSummaryCard
                label="Final Price After Discount & Tax"
                value={finalPrice.toFixed(2)}
                subtitle={`Discount savings: ${discountAmount.toFixed(2)} | Tax: ${taxAmount.toFixed(2)}`}
                isPrimary={true}
                badgeText={`${discountPercent}% OFF`}
                badgeVariant="emerald"
              />
              <div className="grid grid-cols-2 gap-3">
                <ResultSummaryCard
                  label="Total Savings"
                  value={discountAmount.toFixed(2)}
                  subtitle="Discount amount"
                />
                <ResultSummaryCard
                  label="Sales Tax Amount"
                  value={taxAmount.toFixed(2)}
                  subtitle={`Applied ${taxPercent}% tax`}
                />
              </div>

              <ResultsChart
                type="donut"
                title="Price & Savings Breakdown"
                subtitle="Price components of your purchase"
                height={260}
                donutData={discountDonutData}
              />
            </div>
          </>
        )}

        {mode === "percentOf" && (
          <>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
                Percentage Calculation Inputs
              </h3>
              <SliderInput
                label="Percentage Value (X)"
                value={percentValue}
                onChange={setPercentValue}
                min={0.1}
                max={200}
                step={0.5}
                suffix="%"
              />
              <SliderInput
                label="Total Amount (Y)"
                value={ofValue}
                onChange={setOfValue}
                min={1}
                max={100000}
                step={10}
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
                Calculated Value
              </h3>
              <ResultSummaryCard
                label={`What is ${percentValue}% of ${ofValue}?`}
                value={mode1Result.toFixed(2)}
                subtitle={`${percentValue}% × ${ofValue} = ${mode1Result.toFixed(2)}`}
                isPrimary={true}
                badgeVariant="emerald"
              />
            </div>
          </>
        )}

        {mode === "percentChange" && (
          <>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
                Value Comparison Inputs
              </h3>
              <SliderInput
                label="Original Initial Value"
                value={fromValue}
                onChange={setFromValue}
                min={1}
                max={100000}
                step={10}
              />
              <SliderInput
                label="New Final Value"
                value={toValue}
                onChange={setToValue}
                min={1}
                max={100000}
                step={10}
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
                Percentage Shift Result
              </h3>
              <ResultSummaryCard
                label="Percentage Change"
                value={`${mode2Percent >= 0 ? "+" : ""}${mode2Percent.toFixed(2)}%`}
                subtitle={`Difference of ${mode2Diff >= 0 ? "+" : ""}${mode2Diff.toFixed(2)}`}
                isPrimary={true}
                badgeText={mode2Percent >= 0 ? "Increase" : "Decrease"}
                badgeVariant={mode2Percent >= 0 ? "emerald" : "amber"}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
