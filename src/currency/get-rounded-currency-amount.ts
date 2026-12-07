import { roundHalfAwayFromZero } from "../number/_shared.js";

/**
 * Rounds a main-unit amount to 2 decimals by default — the half-up rounding a customer
 * expects on a receipt, applied away from zero for negatives and on the decimal the
 * amount prints as, so `1.005` is `1.01`, not `1`. A non-finite `fractionDigits` gives
 * `NaN` rather than an unrounded amount.
 *
 * @example getRoundedCurrencyAmount(12.3456) // 12.35
 */
export function getRoundedCurrencyAmount(amount: number, fractionDigits = 2): number {
  return roundHalfAwayFromZero(amount, fractionDigits);
}
