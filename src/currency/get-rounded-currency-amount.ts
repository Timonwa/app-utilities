import { roundHalfAwayFromZero } from "../number/_shared.js";

/**
 * Rounds a main-unit amount to a currency-sensible number of decimals — the half-up
 * rounding a customer expects on a receipt, applied away from zero for negatives and on
 * the decimal the amount prints as, so `1.005` is `1.01`, not `1`.
 *
 * @example getRoundedCurrencyAmount(12.3456) // 12.35
 * @example getRoundedCurrencyAmount(12.3456, 0) // 12
 */
export function getRoundedCurrencyAmount(amount: number, fractionDigits = 2): number {
  return roundHalfAwayFromZero(amount, fractionDigits);
}
