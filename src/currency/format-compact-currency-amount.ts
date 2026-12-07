import { createNumberFormat } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";

export interface FormatCompactCurrencyAmountOptions {
  locale?: string;
}

/**
 * Formats a main-unit amount in compact notation for dashboards — "₦1.5M", "$2.3K".
 * Takes MAIN units, unlike the minor-unit formatters. Returns `""` for a missing or
 * non-finite amount and the bare amount for an unknown currency. The locale defaults to
 * the runtime locale; pass one for server rendering. An invalid one falls back to it.
 *
 * @example formatCompactCurrencyAmount(1_500_000, "NGN", { locale: "en-NG" }) // "₦1.5M"
 */
export function formatCompactCurrencyAmount(
  amount: number | null | undefined,
  currency: string,
  options?: FormatCompactCurrencyAmountOptions | null,
): string {
  if (!isNumber(amount)) return "";
  const formatter = createNumberFormat(options?.locale, {
    style: "currency",
    currency,
    notation: "compact",
    // Left to default, ICU 76 and earlier derive the minimum from the currency's
    // digits and pad "$950" to "$950.0" — output would vary by Node version.
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  });
  return formatter ? formatter.format(amount) : String(amount);
}
