"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { SliderInput } from "@/components/common/SliderInput";
import { ResultSummaryCard } from "@/components/common/ResultSummaryCard";
import { ResultsChart } from "@/components/common/ResultsChart";
import { calculateLoanRepayment } from "@/lib/math/amortization";
import { useUrlParams } from "@/hooks/useUrlParams";

export function MortgageCalculator() {
  const { formatAmount, currencySymbol } = useCurrency();
  const { getParamNumber, setParams } = useUrlParams();

  const [homePrice, setHomePrice] = useState<number>(() => getParamNumber("price", 400000));
  const [downPercent, setDownPercent] = useState<number>(() => getParamNumber("down", 20));
  const [interestRate, setInterestRate] = useState<number>(() => getParamNumber("rate", 6.8));
  const [termYears, setTermYears] = useState<number>(() => getParamNumber("term", 30));
  const [propertyTaxAnnual, setPropertyTaxAnnual] = useState<number>(() => getParamNumber("tax", 4800));
  const [homeInsuranceAnnual, setHomeInsuranceAnnual] = useState<number>(() => getParamNumber("ins", 1800));

  useEffect(() => {
    setParams({
      price: homePrice,
      down: downPercent,
      rate: interestRate,
      term: termYears,
      tax: propertyTaxAnnual,
      ins: homeInsuranceAnnual,
    });
  }, [homePrice, downPercent, interestRate, termYears, propertyTaxAnnual, homeInsuranceAnnual, setParams]);

  const downAmount = (homePrice * downPercent) / 100;
  const loanPrincipal = Math.max(0, homePrice - downAmount);

  const baseResult = useMemo(() => {
    return calculateLoanRepayment(loanPrincipal, interestRate, termYears, 0);
  }, [loanPrincipal, interestRate, termYears]);

  const monthlyTax = propertyTaxAnnual / 12;
  const monthlyInsurance = homeInsuranceAnnual / 12;
  const pmiMonthly = downPercent < 20 ? (loanPrincipal * 0.0075) / 12 : 0;

  const totalMonthlyPITI = baseResult.monthlyPayment + monthlyTax + monthlyInsurance + pmiMonthly;

  const donutData = [
    { name: "Principal & Interest", value: Math.round(baseResult.monthlyPayment), color: "#1B2A4A" },
    { name: "Property Tax", value: Math.round(monthlyTax), color: "#B4432F" },
    { name: "Home Insurance", value: Math.round(monthlyInsurance), color: "#C89B3C" },
    ...(pmiMonthly > 0 ? [{ name: "PMI", value: Math.round(pmiMonthly), color: "#8296ce" }] : []),
  ];

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Home Purchase & Financing
          </h3>

          <SliderInput
            label="Home Purchase Price"
            value={homePrice}
            onChange={setHomePrice}
            min={50000}
            max={3000000}
            step={10000}
            prefix={currencySymbol}
          />

          <SliderInput
            label={`Down Payment (${downPercent}% = ${formatAmount(downAmount)})`}
            value={downPercent}
            onChange={setDownPercent}
            min={0}
            max={50}
            step={1}
            suffix="%"
            helpText={downPercent < 20 ? "Down payment under 20% incurs Private Mortgage Insurance (PMI)" : "No PMI required!"}
          />

          <SliderInput
            label="Interest Rate"
            value={interestRate}
            onChange={setInterestRate}
            min={1.0}
            max={15.0}
            step={0.1}
            suffix="%"
          />

          <SliderInput
            label="Loan Duration"
            value={termYears}
            onChange={setTermYears}
            min={10}
            max={30}
            step={5}
            suffix="Years"
          />

          <SliderInput
            label="Annual Property Tax"
            value={propertyTaxAnnual}
            onChange={setPropertyTaxAnnual}
            min={0}
            max={30000}
            step={200}
            prefix={currencySymbol}
          />

          <SliderInput
            label="Annual Home Insurance"
            value={homeInsuranceAnnual}
            onChange={setHomeInsuranceAnnual}
            min={0}
            max={10000}
            step={100}
            prefix={currencySymbol}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider px-1">
            Total Monthly Cost (PITI)
          </h3>

          <ResultSummaryCard
            label="Total Monthly PITI Payment"
            value={formatAmount(totalMonthlyPITI)}
            subtitle={`Principal, Interest, Tax, Insurance & PMI`}
            isPrimary={true}
            badgeText={downPercent >= 20 ? "20% Down — Zero PMI" : "PMI Included"}
            badgeVariant="emerald"
          />

          <div className="grid grid-cols-2 gap-3">
            <ResultSummaryCard
              label="Principal & Interest"
              value={formatAmount(baseResult.monthlyPayment)}
              subtitle={`Base loan repayment`}
            />
            <ResultSummaryCard
              label="Taxes & Insurance"
              value={formatAmount(monthlyTax + monthlyInsurance + pmiMonthly)}
              subtitle="Taxes, insurance & fees"
            />
          </div>

          <ResultsChart
            type="donut"
            donutData={donutData}
            title="Monthly Payment Breakdown (PITI)"
            height={260}
          />
        </div>
      </div>
    </div>
  );
}
