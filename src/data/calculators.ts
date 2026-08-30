import { CalculatorDefinition } from "@/types/calculator";

export const CALCULATORS: CalculatorDefinition[] = [
  {
    id: "loan-repayment",
    slug: "loan-repayment-calculator",
    title: "Loan Repayment & Amortization Calculator",
    shortTitle: "Loan Repayment",
    category: "loans-debt",
    description: "Calculate monthly loan payments, total interest costs, and full amortization schedules in any currency. Simulate extra payments to see interest savings.",
    iconName: "Calculator",
    featured: true,
    keywords: ["loan repayment calculator", "amortization schedule", "loan payment", "interest calculator", "extra payment loan"],
    formulaSummary: "P = [r * PV] / [1 - (1 + r)^(-n)]",
    howItWorks: {
      description: "This loan repayment calculator computes the exact fixed monthly payment required to fully pay off a loan over a given term. It factors in interest compounding and lets you simulate extra monthly principal payments.",
      formula: "P = \\frac{r \\cdot PV}{1 - (1 + r)^{-n}}",
      steps: [
        "Enter your loan principal amount and annual interest rate.",
        "Select your loan term in years or months.",
        "Add optional extra monthly payments to calculate accelerated payoff.",
        "View live payment breakdown charts and detailed annual/monthly amortization tables."
      ],
      example: {
        input: "Loan Amount: 250,000 | Rate: 6.5% | Term: 30 Years | Extra: 100/mo",
        output: "Monthly Payment: 1,580.17 | Total Interest Saved: 34,210 | Time Saved: 3.5 Years",
        explanation: "By making a modest extra monthly payment toward principal, you drastically reduce the total interest accumulated over 30 years."
      }
    },
    faqs: [
      {
        question: "How is monthly loan interest calculated?",
        answer: "Monthly interest is calculated by dividing your annual interest rate by 12 and multiplying it by your remaining principal balance at the start of the month."
      },
      {
        question: "Does this calculator work in any currency?",
        answer: "Yes! CalcHub uses a global currency engine. Simply select your preferred currency in the header, and all numbers, tables, and charts adapt instantly."
      },
      {
        question: "How do extra principal payments reduce loan terms?",
        answer: "Extra payments directly reduce your remaining principal balance, which immediately lowers the interest generated in subsequent months and shortens the total payoff timeline."
      }
    ],
    relatedCalculatorIds: ["mortgage-calculator", "debt-payoff", "compound-interest"]
  },
  {
    id: "compound-interest",
    slug: "compound-interest-calculator",
    title: "Compound Interest Calculator",
    shortTitle: "Compound Interest",
    category: "savings-investing",
    description: "Project long-term compound wealth growth with custom deposit frequencies, interest rates, and inflation adjustments across any currency.",
    iconName: "TrendingUp",
    featured: true,
    keywords: ["compound interest calculator", "future value", "investment growth", "savings compound", "interest calculator"],
    formulaSummary: "A = P(1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)]",
    howItWorks: {
      description: "Compound interest generates interest on both your initial principal and previously earned interest, creating exponential asset growth over time.",
      formula: "A = P\\left(1 + \\frac{r}{n}\\right)^{nt}",
      steps: [
        "Enter your starting principal balance.",
        "Set your monthly or annual regular contribution amount.",
        "Specify expected annual return rate and compounding frequency.",
        "Review interactive balance projection graphs and breakdown metrics."
      ],
      example: {
        input: "Starting: 10,000 | Monthly: 500 | Rate: 8% | Duration: 20 Years",
        output: "Total Balance: 346,842 | Total Interest Earned: 216,842",
        explanation: "Your total out-of-pocket contribution was 130,000, while compound growth generated an additional 216,842."
      }
    },
    faqs: [
      {
        question: "What is the difference between simple and compound interest?",
        answer: "Simple interest pays interest only on the principal amount, whereas compound interest adds earned interest back into the principal so your money earns interest on interest."
      },
      {
        question: "What compounding frequency should I select?",
        answer: "Most savings accounts compound daily or monthly, while many traditional investment portfolios report annual compounding."
      }
    ],
    relatedCalculatorIds: ["savings-goal", "investment-return", "retirement-calculator"]
  },
  {
    id: "currency-converter",
    slug: "currency-converter-calculator",
    title: "Multi-Currency Converter",
    shortTitle: "Currency Converter",
    category: "currency-exchange",
    description: "Convert amounts across 50+ world currencies instantly with live exchange rates, custom overrides, and a quick denomination matrix breakdown.",
    iconName: "Globe",
    featured: true,
    keywords: ["currency converter", "exchange rate calculator", "forex converter", "usd to eur", "multi currency", "zambian kwacha converter"],
    formulaSummary: "Target Amount = Source Amount * Exchange Rate",
    howItWorks: {
      description: "Converts financial values from one global currency to another using exact exchange multipliers and custom rates.",
      steps: [
        "Select your source currency and target currency.",
        "Type the amount to convert.",
        "Optionally adjust the exchange rate manually to reflect custom FX fees or transfer margins."
      ],
      example: {
        input: "1,000 USD to EUR | Rate: 0.92",
        output: "920.00 EUR",
        explanation: "Every 1 USD yields 0.92 EUR at the selected exchange rate."
      }
    },
    faqs: [
      {
        question: "Can I enter custom exchange rates?",
        answer: "Yes! You can manually override exchange rates to match exact bank FX rates, credit card fees, or airport exchange kiosks."
      }
    ],
    relatedCalculatorIds: ["salary-tax", "percentage-calculator", "loan-repayment"]
  },
  {
    id: "savings-goal",
    slug: "savings-goal-calculator",
    title: "Savings Goal Calculator",
    shortTitle: "Savings Goal",
    category: "savings-investing",
    description: "Calculate how much you need to save each month or how long it will take to reach your target savings goal.",
    iconName: "Target",
    featured: false,
    keywords: ["savings goal calculator", "target savings", "time to save", "savings planner"],
    formulaSummary: "Required Contribution = Target Goal / [( (1+r)^n - 1 ) / r]",
    howItWorks: {
      description: "Determines the exact monthly savings commitment required to achieve a target financial goal within your chosen timeframe.",
      steps: [
        "Set your overall savings target goal.",
        "Enter your initial starting deposit.",
        "Select your target timeframe in months or years."
      ],
      example: {
        input: "Target: 50,000 | Initial: 5,000 | Timeline: 5 Years | Interest: 4%",
        output: "Required Monthly Deposit: 673.40",
        explanation: "Saving 673.40 per month for 60 months with 4% interest builds a 50,000 total nest egg."
      }
    },
    faqs: [
      {
        question: "Does this factor in interest growth?",
        answer: "Yes, any expected annual return or high-yield savings APY is factored into reducing the required monthly deposit."
      }
    ],
    relatedCalculatorIds: ["compound-interest", "budget-planner", "investment-return"]
  },
  {
    id: "budget-planner",
    slug: "budget-planner-calculator",
    title: "Simple Budget Planner (50/30/20 & Custom)",
    shortTitle: "Budget Planner",
    category: "budgeting",
    description: "Structure your monthly net income into Needs, Wants, and Savings using the 50/30/20 rule or custom expense categories.",
    iconName: "PieChart",
    featured: true,
    keywords: ["budget planner", "50 30 20 budget", "expense calculator", "income expense breakdown"],
    formulaSummary: "Income - Needs (50%) - Wants (30%) - Savings (20%) = Surplus/Deficit",
    howItWorks: {
      description: "Divides monthly net income into foundational expense buckets to ensure balanced financial health and consistent savings growth.",
      steps: [
        "Enter total monthly net take-home income.",
        "Input fixed essential expenses (housing, utilities, groceries, debt).",
        "Input discretionary lifestyle expenses (dining, entertainment, subscriptions).",
        "Compare actual allocations against the recommended 50/30/20 baseline."
      ],
      example: {
        input: "Monthly Income: 4,000 | Needs: 2,100 | Wants: 1,100 | Savings: 800",
        output: "Needs: 52.5% | Wants: 27.5% | Savings: 20.0%",
        explanation: "Your budget aligns closely with healthy financial targets, delivering a strong 20% savings rate."
      }
    },
    faqs: [
      {
        question: "What is the 50/30/20 budgeting rule?",
        answer: "It recommends spending 50% of take-home income on essentials (Needs), 30% on lifestyle (Wants), and putting 20% directly into savings or debt payoff."
      }
    ],
    relatedCalculatorIds: ["salary-tax", "debt-payoff", "savings-goal"]
  },
  {
    id: "debt-payoff",
    slug: "debt-payoff-calculator",
    title: "Debt Payoff Calculator (Snowball vs Avalanche)",
    shortTitle: "Debt Payoff",
    category: "loans-debt",
    description: "Compare Debt Snowball (lowest balance first) vs Debt Avalanche (highest APR first) strategies to pay off credit cards and loans faster.",
    iconName: "Flame",
    featured: true,
    keywords: ["debt payoff calculator", "debt snowball", "debt avalanche", "credit card payoff", "pay off debt fast"],
    formulaSummary: "Avalanche = Min APR first; Snowball = Min Balance first",
    howItWorks: {
      description: "Evaluates multi-debt repayment schedules, comparing psychological momentum (Snowball) against maximum interest savings (Avalanche).",
      steps: [
        "List your current debts (balances, minimum monthly payments, interest rates).",
        "Enter your total extra monthly debt repayment budget.",
        "Compare payoff duration, interest saved, and timeline graphs between strategies."
      ],
      example: {
        input: "Card A: 3,000 @ 22% | Loan B: 8,000 @ 9% | Extra Budget: 300/mo",
        output: "Avalanche Saves: 1,420 in Interest & Pays Off 4 Months Faster",
        explanation: "Avalanche prioritizes high-interest credit card debt, minimizing total interest paid."
      }
    },
    faqs: [
      {
        question: "Which is better: Debt Snowball or Debt Avalanche?",
        answer: "Debt Avalanche saves the most money mathematically by targeting high APRs first. Debt Snowball builds psychological momentum by knocking out small balances quickly."
      }
    ],
    relatedCalculatorIds: ["loan-repayment", "budget-planner", "mortgage-calculator"]
  },
  {
    id: "mortgage-calculator",
    slug: "mortgage-calculator",
    title: "Mortgage & Home Loan Calculator",
    shortTitle: "Mortgage Calculator",
    category: "real-estate",
    description: "Calculate full homeownership costs including principal, interest, property taxes, home insurance, PMI, and HOA fees in any currency.",
    iconName: "Home",
    featured: true,
    keywords: ["mortgage calculator", "home loan payment", "piti calculator", "property tax calculator", "down payment calculator"],
    formulaSummary: "PITI = Principal + Interest + Tax + Insurance + PMI + HOA",
    howItWorks: {
      description: "Provides a complete breakdown of total monthly housing expenses (PITI) and full 15/30 year loan amortization schedules.",
      steps: [
        "Enter home purchase price and down payment percentage/amount.",
        "Set loan term (e.g. 15, 20, 30 years) and interest rate.",
        "Add estimated annual property taxes, home insurance, and HOA dues.",
        "View complete PITI donut chart breakdown and loan payoff metrics."
      ],
      example: {
        input: "Home Price: 400,000 | Down: 20% (80,000) | Rate: 6.8% | 30 Years",
        output: "Monthly PITI Payment: 2,580.40 | Principal & Interest: 2,086.30",
        explanation: "A 20% down payment eliminates private mortgage insurance (PMI), keeping monthly payments lower."
      }
    },
    faqs: [
      {
        question: "What is PMI and how can I avoid it?",
        answer: "Private Mortgage Insurance (PMI) is required by lenders when down payments are under 20%. Reaching 20% equity removes PMI."
      }
    ],
    relatedCalculatorIds: ["loan-repayment", "rent-vs-buy", "investment-return"]
  },
  {
    id: "retirement-calculator",
    slug: "retirement-calculator",
    title: "Retirement Savings Projector",
    shortTitle: "Retirement Projector",
    category: "retirement",
    description: "Project your retirement nest egg size, monthly sustainable retirement income, and check retirement readiness adjusted for inflation.",
    iconName: "Compass",
    featured: false,
    keywords: ["retirement calculator", "pension projector", "retirement nest egg", "401k calculator", "fire calculator"],
    formulaSummary: "Nest Egg = FV(Current + Contributions) - Inflation Adjustment",
    howItWorks: {
      description: "Simulates lifetime savings accumulation and post-retirement drawdowns based on inflation and portfolio returns.",
      steps: [
        "Enter current age and target retirement age.",
        "Input existing retirement savings and monthly contribution.",
        "Specify expected annual return rate and inflation rate estimate."
      ],
      example: {
        input: "Age: 30 | Retire: 65 | Current: 25,000 | Monthly: 750 | Return: 7%",
        output: "Estimated Nest Egg at 65: 1,420,000 | Monthly Spending Capacity: 5,680",
        explanation: "Consistent monthly contributions over 35 years accumulate a multi-million nest egg capable of sustaining retirement income."
      }
    },
    faqs: [
      {
        question: "What safe withdrawal rate should I use in retirement?",
        answer: "The 4% rule is a widely referenced benchmark suggesting you can withdraw 4% of your nest egg in year 1 of retirement (adjusted for inflation thereafter) with low risk of running out of funds."
      }
    ],
    relatedCalculatorIds: ["compound-interest", "investment-return", "savings-goal"]
  },
  {
    id: "investment-return",
    slug: "investment-return-calculator",
    title: "Investment Return & CAGR Calculator",
    shortTitle: "Investment Return",
    category: "savings-investing",
    description: "Calculate total investment ROI, Compound Annual Growth Rate (CAGR), and inflation-adjusted real purchasing power growth.",
    iconName: "BarChart3",
    featured: false,
    keywords: ["investment return calculator", "cagr calculator", "roi calculator", "inflation adjusted return"],
    formulaSummary: "CAGR = (End Value / Initial Value)^(1 / n) - 1",
    howItWorks: {
      description: "Measures annualized portfolio returns and contrasts nominal investment growth against real inflation-adjusted purchasing power.",
      steps: [
        "Enter initial investment principal.",
        "Input total ending investment value or annual percentage return.",
        "Toggle inflation adjustment to view real purchasing power."
      ],
      example: {
        input: "Initial: 20,000 | End: 50,000 | Duration: 10 Years",
        output: "Total ROI: +150.0% | CAGR: 9.60% Per Year",
        explanation: "Your investment grew at an average annualized rate of 9.60% over the 10-year period."
      }
    },
    faqs: [
      {
        question: "What is CAGR?",
        answer: "Compound Annual Growth Rate (CAGR) measures the geometric mean return rate of an investment over multiple time periods."
      }
    ],
    relatedCalculatorIds: ["compound-interest", "retirement-calculator", "percentage-calculator"]
  },
  {
    id: "salary-tax",
    slug: "salary-tax-calculator",
    title: "Salary & Take-Home Pay Estimator",
    shortTitle: "Salary & Tax",
    category: "tax-income",
    description: "Estimate net take-home salary after income taxes, social contributions, and deductions. Includes country tax presets + custom manual brackets.",
    iconName: "Receipt",
    featured: true,
    countryPresetsSupported: true,
    keywords: ["salary calculator", "take home pay calculator", "income tax calculator", "paycheck calculator", "net salary"],
    formulaSummary: "Net Pay = Gross Income - Income Tax - Social Security - Deductions",
    howItWorks: {
      description: "Calculates net take-home pay across annual, monthly, bi-weekly, and hourly frequencies using progressive tax brackets.",
      steps: [
        "Select your country tax preset (US, UK, CA, AU, DE, IN, ZA, ZM, or Custom).",
        "Enter gross income and pay frequency.",
        "View tax bracket breakdown, effective tax rate, and pay stub donut chart."
      ],
      example: {
        input: "Gross Salary: 75,000/yr | Preset: US Single Filer",
        output: "Net Annual Take-Home: 58,250 | Monthly Net: 4,854.17 | Effective Tax Rate: 22.3%",
        explanation: "Progressive tax brackets apply lower rates to initial income tiers, yielding a 22.3% effective tax rate."
      }
    },
    faqs: [
      {
        question: "Can I enter custom tax brackets?",
        answer: "Yes! If your country is not in the preset list, select 'Custom / Manual Entry' to define your specific tax rate or bracket structure."
      }
    ],
    relatedCalculatorIds: ["budget-planner", "currency-converter", "loan-repayment"]
  },
  {
    id: "percentage-calculator",
    slug: "percentage-calculator",
    title: "Percentage & Discount Calculator",
    shortTitle: "Percentage & Discount",
    category: "business",
    description: "Multi-mode percentage calculator: find percentage of a value, percentage increase/decrease, sales discounts, and tax additions.",
    iconName: "Percent",
    featured: false,
    keywords: ["percentage calculator", "discount calculator", "percent increase", "percent change calculator", "sales tax calculator"],
    formulaSummary: "Result = Value * (Percentage / 100)",
    howItWorks: {
      description: "Solves standard percentage problems, price markups, sales discounts, and relative percentage changes.",
      steps: [
        "Select calculation mode (Percentage of value, % Change, or Sales Discount).",
        "Enter initial value and percentage rate.",
        "Get instant results with step-by-step mathematical breakdown."
      ],
      example: {
        input: "Discount Mode | Original Price: 150 | Discount: 25% | Tax: 8%",
        output: "Final Price: 121.50 | Savings: 37.50",
        explanation: "A 25% discount lowers the price to 112.50, and 8% sales tax yields a final cost of 121.50."
      }
    },
    faqs: [
      {
        question: "How do I calculate a percentage increase?",
        answer: "Subtract the original value from the new value, divide by the original value, and multiply by 100."
      }
    ],
    relatedCalculatorIds: ["tip-split", "currency-converter", "budget-planner"]
  },
  {
    id: "tip-split",
    slug: "tip-and-bill-split-calculator",
    title: "Tip & Bill Split Calculator",
    shortTitle: "Tip & Bill Split",
    category: "business",
    description: "Calculate meal tips, total bill amounts, and per-person split shares with optional rounding options in any currency.",
    iconName: "Users",
    featured: false,
    keywords: ["tip calculator", "bill split calculator", "split bill", "restaurant tip", "per person cost"],
    formulaSummary: "Per Person = (Bill + Tip) / Number of People",
    howItWorks: {
      description: "Divides dining or event bills fairly among group members with custom tip percentages and rounding options.",
      steps: [
        "Enter total bill amount.",
        "Select tip percentage preset (10%, 15%, 18%, 20%, 25%, or custom).",
        "Set number of people splitting the bill."
      ],
      example: {
        input: "Bill Amount: 180 | Tip: 20% (36) | Split: 4 People",
        output: "Total Bill: 216.00 | Per Person Share: 54.00",
        explanation: "Each person pays 54.00 total including tip."
      }
    },
    faqs: [
      {
        question: "Can I round the total per person share?",
        answer: "Yes, you can round up to the nearest whole unit for clean cash or transfer payments."
      }
    ],
    relatedCalculatorIds: ["percentage-calculator", "budget-planner", "currency-converter"]
  }
];

export function getCalculatorById(id: string): CalculatorDefinition | undefined {
  return CALCULATORS.find((c) => c.id === id);
}

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function getCalculatorsByCategory(categoryId: string): CalculatorDefinition[] {
  return CALCULATORS.filter((c) => c.category === categoryId);
}

export function getFeaturedCalculators(): CalculatorDefinition[] {
  return CALCULATORS.filter((c) => c.featured);
}
