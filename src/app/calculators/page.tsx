import { type Metadata } from "next";
import { CalculatorDirectory } from "@/components/calculators/CalculatorDirectory";

export const metadata: Metadata = {
  title: "Financial Calculator Directory — CalcHub",
  description:
    "Browse 12+ free multi-currency financial calculators: mortgage, loan repayment, compound interest, retirement, salary & tax, budget planner, currency converter, and more. Works in USD, GBP, EUR, ZMW, NGN, KES, and 50+ currencies.",
  keywords: [
    "financial calculators",
    "mortgage calculator",
    "loan calculator",
    "compound interest calculator",
    "retirement calculator",
    "salary tax calculator",
    "budget planner",
    "currency converter",
    "Zambian kwacha",
    "multi-currency finance tools",
  ],
  alternates: {
    canonical: "/calculators",
  },
  openGraph: {
    title: "Financial Calculator Directory — CalcHub",
    description:
      "12+ free financial calculators with real-time multi-currency support. Mortgage, loans, savings, retirement, taxes, budget, and more.",
    url: "/calculators",
    type: "website",
  },
};

export default function CalculatorsPage() {
  return <CalculatorDirectory />;
}
