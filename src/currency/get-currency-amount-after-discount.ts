import { addDecimals } from "../number/_shared.js";
import { getCurrencyDiscountAmount } from "./get-currency-discount-amount.js";

/**
 * What remains after a percentage discount. The percentage is not clamped, so over 100
 * gives a negative price, and the result is unrounded; round it with
 * `getRoundedCurrencyAmount` before showing or charging it.
 *
 * @example getCurrencyAmountAfterDiscount(100, 20) // 80
 */
export function getCurrencyAmountAfterDiscount(
  originalPrice: number,
  discountPercentage: number,
): number {
  return addDecimals(
    originalPrice,
    0 - getCurrencyDiscountAmount(originalPrice, discountPercentage),
  );
}
