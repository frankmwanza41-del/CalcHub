---
name: calculator-registry
description: "Data pattern and architectural guidelines for the central CalcHub calculator registry."
---
# Calculator Registry Data Pattern for CalcHub

## 1. Architectural Principle
Calculators are declared as declarative configuration objects in a centralized registry (`src/data/calculators.ts`). Pages (`/`, `/calculators`, `/category/[slug]`, `/calculator/[slug]`) dynamically consume this registry for routing, SEO metadata, filtering, breadcrumbs, search indexing, and related tool recommendations.

## 2. Registry Schema Definition
Each calculator entry adheres to the TypeScript interface `CalculatorDefinition`:

```typescript
export interface CalculatorDefinition {
  id: string;                      // Unique identifier, e.g. "loan-repayment"
  slug: string;                    // URL slug, e.g. "loan-repayment-calculator"
  title: string;                   // Display title, e.g. "Loan Repayment & Amortization Calculator"
  shortTitle: string;              // Compact title for cards & menus
  category: CalculatorCategoryId;  // Category identifier
  description: string;             // Concise meta description (120-160 chars)
  icon: string;                    // Lucide icon name or component identifier
  featured?: boolean;              // Featured on homepage
  keywords: string[];              // Search & SEO keywords
  formulaSummary: string;          // Quick math overview
  howItWorks: {
    description: string;
    formula?: string;
    steps: string[];
    example: {
      input: string;
      output: string;
      explanation: string;
    };
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedCalculatorIds: string[];  // 3-4 related calculator IDs
  countryPresetsSupported?: boolean;
}
```

## 3. Categories Schema
```typescript
export interface CategoryDefinition {
  id: CalculatorCategoryId;
  slug: string;
  title: string;
  description: string;
  icon: string;
  featuredOrder?: number;
}
```

## 4. Calculator Component Pattern
Every calculator implementation component (e.g. `src/components/calculators/LoanRepaymentCalculator.tsx`):
1. **Reads Currency**: Uses `useCurrency()` hook from `CurrencyContext` to access `currency`, `formatAmount()`, `currencySymbol`.
2. **State & URL Sync**: Initializes state from URL query parameters (if present) and updates URL params when inputs change (debounced or on change) for easy scenario sharing.
3. **Tactile Inputs**: Combines `SliderInput` (synced slider + numeric text field) with validation bounds.
4. **Live Results Display**: Uses `ResultSummaryCard` with tabular/monospace figures (`font-mono tracking-tight`).
5. **Interactive Data Viz**: Integrates dynamic Recharts charts (donut for breakdowns, area/bar/line for projections/amortization).
6. **Zero Hardcoded Symbols**: Never renders `$` or any currency symbol directly; always passes numbers through `formatAmount(value)` or `useCurrency().currency.symbol`.
