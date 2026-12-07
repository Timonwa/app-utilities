import { formatCurrencyFromMinorUnit } from "./format-currency-from-minor-unit.js";
import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

export interface FormatCurrencyMapFromMinorUnitsOptions {
  locale?: string;
  hideZero?: boolean;
}

/**
 * Formats a currency-code → minor-unit-amount map as display strings for a stat card,
 * sorted by descending main-unit face value (no exchange rates), so ¥1,000 ranks above
 * $45 (4500 cents). `hideZero`, on by default, drops zero and non-finite totals but keeps
 * negative ones; `null` reads as `{}`. The locale defaults to the runtime locale; pass
 * one for server rendering.
 *
 * @example formatCurrencyMapFromMinorUnits({ NGN: 12_000_000, USD: 4500 }, { locale: "en-NG" }) // ["₦120,000.00", "US$45.00"]
 */
export function formatCurrencyMapFromMinorUnits(
  values: Record<string, number> | null | undefined,
  options?: FormatCurrencyMapFromMinorUnitsOptions | null,
): string[] {
  const hideZero = options?.hideZero ?? true;
  return Object.entries(values ?? {})
    .filter(([, amount]) => !hideZero || (Number.isFinite(amount) && amount !== 0))
    .map(([currency, amount]) => ({
      currency,
      amount,
      mainUnitAmount: amount / 10 ** getCurrencyFractionDigits(currency),
    }))
    .sort((a, b) => compareDescendingWithNaNLast(a.mainUnitAmount, b.mainUnitAmount))
    .map(({ currency, amount }) =>
      formatCurrencyFromMinorUnit(amount, currency, { locale: options?.locale }),
    );
}

// A NaN in `b - a` makes the comparator inconsistent and the sort order undefined.
function compareDescendingWithNaNLast(a: number, b: number): number {
  if (Number.isNaN(a)) return Number.isNaN(b) ? 0 : 1;
  if (Number.isNaN(b)) return -1;
  return b - a;
}
