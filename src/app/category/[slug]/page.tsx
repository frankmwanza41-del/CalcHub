import React from "react";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/data/categories";
import { getCalculatorsByCategory } from "@/data/calculators";
import { CalculatorCard } from "@/components/common/CalculatorCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { AdSlot } from "@/components/common/AdSlot";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};

  const title = `${category.title} Calculators — Any Currency`;
  const description = category.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/category/${category.slug}`,
      siteName: "CalcHub",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return notFound();

  const calculators = getCalculatorsByCategory(category.id);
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
        name: "Calculators",
        item: `${baseUrl}/calculators`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category.title} Financial Calculators`,
    description: category.description,
    numberOfItems: calculators.length,
    itemListElement: calculators.map((calc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: calc.title,
      description: calc.description,
      url: `${baseUrl}/calculator/${calc.slug}`,
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={itemListSchema} />
      <Breadcrumbs
        items={[
          { label: "Calculators", href: "/calculators" },
          { label: category.title },
        ]}
      />

      <div className="flex flex-col gap-2 p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 text-white shadow-elevated relative overflow-hidden border border-slate-800">
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ background: "radial-gradient(circle, #2e51ac 0%, transparent 70%)" }}
        />
        <span className="text-xs font-bold text-accent-400 uppercase tracking-wider relative z-10">
          Category Overview
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white relative z-10">
          {category.title} Calculators
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed relative z-10">
          {category.description}
        </p>
      </div>

      {/* Ad slot — category page */}
      <ScrollReveal delay={60}>
        <AdSlot id={`ad-category-${category.slug}`} format="leaderboard" />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculators.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
            No calculators currently listed in this category
          </div>
        ) : (
          calculators.map((calc, index) => (
            <ScrollReveal key={calc.id} delay={index * 45} distance={14}>
              <CalculatorCard calc={calc} />
            </ScrollReveal>
          ))
        )}
      </div>
    </div>
  );
}
