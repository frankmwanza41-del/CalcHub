import { type Metadata } from "next";
import { CALCULATORS } from "@/data/calculators";
import { CalculatorDirectory } from "@/components/calculators/CalculatorDirectory";
import { JsonLd } from "@/components/common/JsonLd";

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
  twitter: {
    card: "summary_large_image",
    title: "Financial Calculator Directory — CalcHub",
    description:
      "12+ free financial calculators with real-time multi-currency support. Mortgage, loans, savings, retirement, taxes, budget, and more.",
  },
};

export default function CalculatorsPage() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://calc-hub-kohl.vercel.app";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "All Calculators",
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "CalcHub Financial Calculators Directory",
    description:
      "Directory of free multi-currency financial calculators for loans, mortgages, investments, retirement, and budgeting.",
    numberOfItems: CALCULATORS.length,
    itemListElement: CALCULATORS.map((calc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: calc.title,
      description: calc.description,
      url: `${baseUrl}/calculator/${calc.slug}`,
    })),
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={itemListSchema} />
      <CalculatorDirectory />
    </>
  );
}
