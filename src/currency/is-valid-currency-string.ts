import { parseCurrencyString } from "./parse-currency-string.js";

/**
 * Whether a string parses to a valid non-negative amount under `parseCurrencyString`'s
 * strict rules, so `"1,5"` and `"5 apples 3"` are invalid.
 *
 * @example isValidCurrencyString("₦1,200.50") // true
 * @example isValidCurrencyString("free") // false
 */
export function isValidCurrencyString(value: string | null | undefined): boolean {
  const parsed = parseCurrencyString(value);
  return parsed !== null && parsed >= 0;
}
