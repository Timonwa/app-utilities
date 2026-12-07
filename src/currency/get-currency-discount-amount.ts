import { calculatePercentOfValue } from "../number/_shared.js";

/**
 * The discount portion of a price, given a percentage. The percentage is not clamped
 * (150 or -10 are applied as given) and the result is unrounded; round it with
 * `getRoundedCurrencyAmount` before showing or charging it.
 *
 * @example getCurrencyDiscountAmount(100, 20) // 20
 */
export function getCurrencyDiscountAmount(
  originalPrice: number,
  discountPercentage: number,
): number {
  return calculatePercentOfValue(originalPrice, discountPercentage);
}
