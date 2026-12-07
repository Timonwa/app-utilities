import { createNumberFormat, shiftDecimalPoint } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";
import { buildDecimalStringFromMinorUnits, formatDecimalString } from "./_shared.js";
import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

export interface FormatCurrencyFromMinorUnitOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
}

/**
 * Formats a minor-unit amount (kobo, cents) as a currency string, exact at any size:
 * it moves the decimal point by the ISO 4217 minor units and shows Intl's display digits,
 * so 12345 HUF fillér is 123 forints, and never shows `"-$0.00"`. Returns `""` for a
 * missing or non-finite amount and for a missing currency or one Intl rejects, never the
 * bare minor units. The locale defaults to the runtime's; pass one for server rendering.
 *
 * @example formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }) // "₦1,234.50"
 */
export function formatCurrencyFromMinorUnit(
  minorUnitAmount: number | bigint | null | undefined,
  currency: string | null | undefined,
  options?: FormatCurrencyFromMinorUnitOptions | null,
): string {
  if (typeof minorUnitAmount !== "bigint" && !isNumber(minorUnitAmount)) return "";
  if (!currency) return "";
  const formatter = createNumberFormat(options?.locale, { style: "currency", currency });
  if (!formatter) return "";
  const digits = getCurrencyFractionDigits(currency);
  // Dividing a number past ~3.5e13 by 100 drops the last cent, so whole minor units
  // become an exact decimal string; BigInt(-0) is 0n, which drops the sign as well.
  if (typeof minorUnitAmount === "bigint" || Number.isInteger(minorUnitAmount)) {
    return formatDecimalString(
      formatter,
      buildDecimalStringFromMinorUnits(BigInt(minorUnitAmount), digits),
    );
  }
  return formatter.format(shiftDecimalPoint(minorUnitAmount, -digits));
}
