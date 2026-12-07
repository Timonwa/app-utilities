import { createNumberFormat } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";
import { getCurrencyDisplayDigits } from "./_shared.js";

export interface FormatCurrencyAmountWithoutSymbolOptions {
  locale?: string;
  currency?: string;
}

/**
 * Formats a main-unit amount with locale-aware separators and fixed decimals but no
 * symbol, for a field or column that already names the currency: the currency's display
 * digits (0 for JPY), else 2, and never `"-0.00"`. Returns `""` for a missing or
 * non-finite amount. The locale defaults to the runtime's; pass one for server rendering.
 *
 * @example formatCurrencyAmountWithoutSymbol(1500, { locale: "en-US", currency: "JPY" }) // "1,500"
 */
export function formatCurrencyAmountWithoutSymbol(
  amount: number | null | undefined,
  options?: FormatCurrencyAmountWithoutSymbolOptions | null,
): string {
  if (!isNumber(amount)) return "";
  const digits =
    (options?.currency ? getCurrencyDisplayDigits(options.currency) : undefined) ?? 2;
  return (
    createNumberFormat(options?.locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })?.format(amount) ?? ""
  );
}
