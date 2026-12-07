import { createNumberFormat } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";

export interface FormatCompactCurrencyAmountOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** "long" names scale and currency ("1.5 million US dollars"). Defaults to "short". */
  compactDisplay?: "short" | "long";
}

/**
 * Formats a main-unit amount in compact notation for dashboards — "₦1.5M", "$2.3K".
 * Takes MAIN units, unlike the minor-unit formatters. `compactDisplay: "long"` spells out
 * scale and currency ("1.5 million US dollars") for an `aria-label`; the default is "short".
 * Returns `""` for a missing or non-finite amount or a currency Intl rejects. The locale
 * defaults to the runtime's (pass one for server rendering); an invalid one falls back.
 *
 * @example formatCompactCurrencyAmount(1_500_000, "NGN", { locale: "en-NG" }) // "₦1.5M"
 */
export function formatCompactCurrencyAmount(
  amount: number | null | undefined,
  currency: string | null | undefined,
  options?: FormatCompactCurrencyAmountOptions | null,
): string {
  if (!isNumber(amount) || !currency) return "";
  const isLong = options?.compactDisplay === "long";
  const formatter = createNumberFormat(options?.locale, {
    style: "currency",
    currency,
    // Intl keeps "$1.5M" for a symbol even when long, so long also names the currency.
    currencyDisplay: isLong ? "name" : "symbol",
    notation: "compact",
    compactDisplay: isLong ? "long" : "short",
    // Left to default, ICU 76 and earlier derive the minimum from the currency's
    // digits and pad "$950" to "$950.0" — output would vary by Node version.
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  });
  return formatter?.format(amount) ?? "";
}
