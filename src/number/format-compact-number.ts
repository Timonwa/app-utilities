import { createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Compact notation for dashboards — "1.5M", "82K" — via Intl, so it localizes ("150万"
 * under ja-JP) instead of hand-picking English suffixes. Returns `""` for a missing or
 * non-finite value. The locale defaults to the runtime's; pass one for server rendering.
 * An invalid one falls back to it.
 *
 * @example formatCompactNumber(1_500_000, "en-US") // "1.5M"
 */
export function formatCompactNumber(
  value: number | null | undefined,
  locale?: string,
): string {
  if (!isNumber(value)) return "";
  return (
    createNumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 })?.format(
      value,
    ) ?? ""
  );
}
