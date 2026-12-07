import { formatCurrencyFromMinorUnit } from "./format-currency-from-minor-unit.js";
import { getCurrencyFractionDigits } from "./get-currency-fraction-digits.js";

export interface FormatCurrencyMapFromMinorUnitsOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** Drops zero totals but keeps negative ones. Defaults to `true`. */
  hideZero?: boolean;
}

/**
 * Formats a currency-code → minor-unit-amount map as display strings for a stat card,
 * sorted by descending main-unit face value (no exchange rates), so ¥1,000 ranks above
 * $45 (4500 cents). Non-finite totals and codes Intl rejects are always dropped;
 * `hideZero`, on by default, also drops zero totals but keeps negative ones. `null` reads
 * as `{}`. The locale defaults to the runtime's; pass one for server rendering.
 *
 * @example formatCurrencyMapFromMinorUnits({ NGN: 12_000_000, USD: 4500 }, { locale: "en-NG" }) // ["₦120,000.00", "US$45.00"]
 */
export function formatCurrencyMapFromMinorUnits(
  values: Record<string, number> | null | undefined,
  options?: FormatCurrencyMapFromMinorUnitsOptions | null,
): string[] {
  const hideZero = options?.hideZero ?? true;
  return Object.entries(values ?? {})
    .filter(([, amount]) => Number.isFinite(amount) && !(hideZero && amount === 0))
    .map(([currency, amount]) => ({
      currency,
      amount,
      mainUnitAmount: amount / 10 ** getCurrencyFractionDigits(currency),
    }))
    .sort((a, b) => b.mainUnitAmount - a.mainUnitAmount)
    .map(({ currency, amount }) =>
      formatCurrencyFromMinorUnit(amount, currency, { locale: options?.locale }),
    )
    .filter((formatted) => formatted !== "");
}
