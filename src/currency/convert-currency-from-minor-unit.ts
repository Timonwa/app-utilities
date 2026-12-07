import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

/**
 * Minor units to main units — kobo to naira, cents to dollars. Pass the currency so its
 * ISO 4217 divisor is used: 100 for NGN and HUF, 1 for JPY, 1000 for KWD. Without one it
 * assumes the common two-decimal case. A non-number gives `NaN`.
 *
 * @example convertCurrencyFromMinorUnit(1250) // 12.5
 * @example convertCurrencyFromMinorUnit(1250, "JPY") // 1250
 */
export function convertCurrencyFromMinorUnit(
  amount: number | null | undefined,
  currency?: string | null,
): number {
  if (typeof amount !== "number") return Number.NaN;
  const divisor = 10 ** (currency ? getCurrencyFractionDigits(currency) : 2);
  return amount / divisor;
}
