import { addDecimals } from "../number/_shared.js";
import { getCurrencyTaxAmount } from "./get-currency-tax-amount.js";

/**
 * A price with tax added, given a percentage rate. The rate is not clamped and the result
 * is unrounded (`9.99` at 7.5% is `10.73925`); round it with `getRoundedCurrencyAmount`
 * before showing or charging it.
 *
 * @example getCurrencyAmountWithTax(100, 7.5) // 107.5
 */
export function getCurrencyAmountWithTax(price: number, taxRate: number): number {
  return addDecimals(price, getCurrencyTaxAmount(price, taxRate));
}
