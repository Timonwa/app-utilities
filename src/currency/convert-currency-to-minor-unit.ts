import { roundHalfAwayFromZero, shiftDecimalPoint } from "../number/_shared.js";
import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

/**
 * Main units to minor units — naira to kobo, dollars to cents — using the currency's ISO
 * 4217 minor units (100 for USD and HUF, 1 for JPY, 1000 for KWD). Unlike other `convert*`
 * functions it rounds: to the nearest whole minor unit, half away from zero (`1.005` is
 * `101`, `-0.005` is `-1`), because minor units are integers.
 *
 * @example convertCurrencyToMinorUnit(12.5) // 1250
 * @example convertCurrencyToMinorUnit(1000, "HUF") // 100000
 */
export function convertCurrencyToMinorUnit(
  amount: number,
  currency?: string | null,
): number {
  const digits = currency ? getCurrencyFractionDigits(currency) : 2;
  return roundHalfAwayFromZero(shiftDecimalPoint(amount, digits), 0);
}
