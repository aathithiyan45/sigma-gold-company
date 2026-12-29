export interface GoldEstimateInput {
  weightGrams: number;
  ratePerGramInr: number;
}

/**
 * Client-side indicative gold value estimator.
 * Final valuation is always subject to in-person purity testing.
 */
export function estimateGoldValue({ weightGrams, ratePerGramInr }: GoldEstimateInput): number {
  if (
    !Number.isFinite(weightGrams) ||
    !Number.isFinite(ratePerGramInr) ||
    weightGrams <= 0 ||
    ratePerGramInr <= 0
  ) {
    return 0;
  }

  return Math.round(weightGrams * ratePerGramInr);
}
