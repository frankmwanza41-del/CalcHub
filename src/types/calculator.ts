export type CalculatorCategoryId =
  | "loans-debt"
  | "savings-investing"
  | "budgeting"
  | "tax-income"
  | "currency-exchange"
  | "business"
  | "real-estate"
  | "retirement";

export interface CategoryDefinition {
  id: CalculatorCategoryId;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: string;
  color: string;
  calculatorCount?: number;
}

export interface CalculatorDefinition {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: CalculatorCategoryId;
  description: string;
  iconName: string;
  featured?: boolean;
  keywords: string[];
  formulaSummary: string;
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
  relatedCalculatorIds: string[];
  countryPresetsSupported?: boolean;
}
