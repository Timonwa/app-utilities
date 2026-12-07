import { createNumberFormat } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";
import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

export interface FormatCurrencyFromMinorUnitOptions {
  locale?: string;
}

/**
 * Formats an amount held in minor units (kobo, cents) as a localized currency string,
 * dividing by the currency's ISO 4217 minor units and showing Intl's display digits, so
 * 12345 HUF fillér shows as 123 forints. Returns `""` for a missing or non-finite amount
 * and the bare amount for an unknown currency; an invalid locale falls back to the
 * runtime's.
 *
 * @example formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }) // "₦1,234.50"
 * @example formatCurrencyFromMinorUnit(500, "JPY", { locale: "ja-JP" }) // "￥500"
 */
export function formatCurrencyFromMinorUnit(
  minorUnitAmount: number | bigint | null | undefined,
  currency: string,
  options?: FormatCurrencyFromMinorUnitOptions | null,
): string {
  const amount =
    typeof minorUnitAmount === "bigint" ? Number(minorUnitAmount) : minorUnitAmount;
  if (!isNumber(amount)) return "";
  const formatter = createNumberFormat(options?.locale, { style: "currency", currency });
  if (!formatter) return String(minorUnitAmount);
  return formatter.format(amount / 10 ** getCurrencyFractionDigits(currency));
}
