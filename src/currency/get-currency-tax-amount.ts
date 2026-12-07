import { calculatePercentOfValue } from "../number/_shared.js";

/**
 * The tax portion of a price, given a percentage rate. The rate is not clamped (a
 * negative one gives a negative tax) and the result is unrounded; round it with
 * `getRoundedCurrencyAmount` before showing or charging it.
 *
 * @example getCurrencyTaxAmount(100, 7.5) // 7.5
 */
export function getCurrencyTaxAmount(price: number, taxRate: number): number {
  return calculatePercentOfValue(price, taxRate);
}
