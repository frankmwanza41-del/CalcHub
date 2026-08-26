export interface AmortizationRow {
  period: number;             // Month number
  year: number;               // Year number
  payment: number;            // Total monthly payment
  principalPayment: number;   // Principal portion
  interestPayment: number;    // Interest portion
  extraPayment: number;       // Extra principal payment
  totalInterestPaid: number;  // Cumulative interest
  remainingBalance: number;   // Ending loan balance
}

export interface LoanCalculationResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  payoffMonths: number;
  amortizationSchedule: AmortizationRow[];
  yearlySchedule: {
    year: number;
    principalPaid: number;
    interestPaid: number;
    endingBalance: number;
  }[];
  savingsWithExtra?: {
    interestSaved: number;
    monthsSaved: number;
  };
}

export function calculateLoanRepayment(
  principal: number,
  annualInterestRate: number,
  termYears: number,
  extraMonthlyPayment = 0
): LoanCalculationResult {
  const safePrincipal = Math.max(0, principal);
  const safeRate = Math.max(0, annualInterestRate);
  const safeTermYears = Math.max(0.1, termYears);
  const safeExtra = Math.max(0, extraMonthlyPayment);

  const totalMonths = Math.round(safeTermYears * 12);
  const monthlyRate = safeRate / 100 / 12;

  // Base monthly payment calculation
  let baseMonthlyPayment = 0;
  if (monthlyRate > 0) {
    baseMonthlyPayment =
      (safePrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);
  } else {
    baseMonthlyPayment = safePrincipal / totalMonths;
  }

  if (isNaN(baseMonthlyPayment) || !isFinite(baseMonthlyPayment)) {
    baseMonthlyPayment = 0;
  }

  const amortizationSchedule: AmortizationRow[] = [];
  let currentBalance = safePrincipal;
  let cumulativeInterest = 0;

  let actualPayoffMonths = 0;

  for (let month = 1; month <= totalMonths && currentBalance > 0.01; month++) {
    const interestPayment = monthlyRate > 0 ? currentBalance * monthlyRate : 0;
    let principalPayment = baseMonthlyPayment - interestPayment;

    if (principalPayment < 0) principalPayment = 0;

    let actualExtra = safeExtra;
    if (principalPayment + actualExtra > currentBalance) {
      principalPayment = Math.min(principalPayment, currentBalance);
      actualExtra = Math.max(0, currentBalance - principalPayment);
    }

    const totalPrincipalThisMonth = principalPayment + actualExtra;
    currentBalance = Math.max(0, currentBalance - totalPrincipalThisMonth);
    cumulativeInterest += interestPayment;
    actualPayoffMonths = month;

    const currentYear = Math.ceil(month / 12);

    amortizationSchedule.push({
      period: month,
      year: currentYear,
      payment: principalPayment + interestPayment + actualExtra,
      principalPayment,
      interestPayment,
      extraPayment: actualExtra,
      totalInterestPaid: cumulativeInterest,
      remainingBalance: currentBalance,
    });
  }

  // Group by year for high-level charts and yearly schedule
  const yearlyMap = new Map<
    number,
    { principalPaid: number; interestPaid: number; endingBalance: number }
  >();

  amortizationSchedule.forEach((row) => {
    const existing = yearlyMap.get(row.year) || {
      principalPaid: 0,
      interestPaid: 0,
      endingBalance: 0,
    };
    existing.principalPaid += row.principalPayment + row.extraPayment;
    existing.interestPaid += row.interestPayment;
    existing.endingBalance = row.remainingBalance;
    yearlyMap.set(row.year, existing);
  });

  const yearlySchedule = Array.from(yearlyMap.entries()).map(([year, data]) => ({
    year,
    principalPaid: data.principalPaid,
    interestPaid: data.interestPaid,
    endingBalance: data.endingBalance,
  }));

  const totalPayment = safePrincipal + cumulativeInterest;

  return {
    monthlyPayment: baseMonthlyPayment,
    totalPayment,
    totalInterest: cumulativeInterest,
    payoffMonths: actualPayoffMonths,
    amortizationSchedule,
    yearlySchedule,
  };
}
