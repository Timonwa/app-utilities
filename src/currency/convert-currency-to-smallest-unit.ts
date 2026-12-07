import { roundHalfAwayFromZero, shiftDecimalPoint } from "../number/_shared.js";
import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

/**
 * Main units to minor units — naira to kobo, dollars to cents — using the currency's ISO
 * 4217 minor units (100 for USD and HUF, 1 for JPY, 1000 for KWD). Rounded half away from
 * zero to a whole number, because a minor unit is by definition indivisible.
 *
 * @example convertCurrencyToSmallestUnit(12.5) // 1250
 * @example convertCurrencyToSmallestUnit(1000, "HUF") // 100000
 */
export function convertCurrencyToSmallestUnit(amount: number, currency?: string): number {
  const digits = currency ? getCurrencyFractionDigits(currency) : 2;
  return roundHalfAwayFromZero(shiftDecimalPoint(amount, digits), 0);
}
