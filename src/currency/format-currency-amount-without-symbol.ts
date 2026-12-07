import { createNumberFormat } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";

/**
 * Locale-aware thousands separators and two fixed decimals, no symbol — for an input
 * field or a table column whose header already names the currency. Returns `""` for a
 * missing or non-finite amount; an invalid locale falls back to the runtime's.
 *
 * @example formatCurrencyAmountWithoutSymbol(1234.5, "en-US") // "1,234.50"
 */
export function formatCurrencyAmountWithoutSymbol(
  amount: number | null | undefined,
  locale?: string,
): string {
  if (!isNumber(amount)) return "";
  return (
    createNumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })?.format(amount) ?? ""
  );
}
