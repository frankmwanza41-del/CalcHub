import React from "react";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/data/categories";
import { getCalculatorsByCategory } from "@/data/calculators";
import { CalculatorCard } from "@/components/common/CalculatorCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { AdSlot } from "@/components/common/AdSlot";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = CATEGORIES.find((c) => c.slug === params.slug);
  if (!category) return {};

  return {
    title: `${category.title} Calculators — Any Currency`,
    description: category.description,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = CATEGORIES.find((c) => c.slug === params.slug);
  if (!category) return notFound();

  const calculators = getCalculatorsByCategory(category.id);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Calculators",
        item: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/calculators`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <JsonLd schema={breadcrumbSchema} />
      <Breadcrumbs
        items={[
          { label: "Calculators", href: "/calculators" },
          { label: category.title },
        ]}
      />

      <div className="flex flex-col gap-2 p-6 rounded-3xl bg-slate-900 text-white shadow-elevated">
        <span className="text-xs font-bold text-brand-300 uppercase tracking-wider">
          Category Overview
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          {category.title} Calculators
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
          {category.description}
        </p>
      </div>

      {/* Ad slot — category page */}
      <AdSlot id={`ad-category-${category.slug}`} format="leaderboard" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculators.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
            No calculators currently listed in this category
          </div>
        ) : (
          calculators.map((calc) => <CalculatorCard key={calc.id} calc={calc} />)
        )}
      </div>
    </div>
  );
}
