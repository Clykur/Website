export type BudgetCurrency = "INR" | "USD";

export const BUDGET_BANDS_BY_CURRENCY: Record<BudgetCurrency, readonly string[]> =
  {
    INR: [
      "Under ₹1 lakh",
      "₹1–5 lakh",
      "₹5–15 lakh",
      "₹15–30 lakh",
      "Above ₹30 lakh",
      "Not sure yet",
    ],
    USD: [
      "Under $2,500",
      "$2,500–$5,000",
      "$5,000–$10,000",
      "$10,000–$25,000",
      "$25,000–$50,000",
      "Above $50,000",
      "Not sure yet",
    ],
  } as const;

export function isValidBudgetBandForCurrency(
  currency: BudgetCurrency,
  band: string,
): boolean {
  return BUDGET_BANDS_BY_CURRENCY[currency].includes(band);
}

export function formatBudgetSummary(
  currency: BudgetCurrency | undefined,
  band: string | undefined,
): string | null {
  const cleanBand = band?.trim();
  if (!cleanBand) return null;
  if (!currency) return cleanBand;
  return `${currency}: ${cleanBand}`;
}
