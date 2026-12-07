import { createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

export interface FormatCompactNumberOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** "long" spells the scale out ("1.5 million"). Defaults to "short". */
  compactDisplay?: "short" | "long";
}

/**
 * Compact notation for dashboards — "1.5M", "82K" — via Intl, so it localizes ("150万"
 * under ja-JP) instead of hand-picking English suffixes. `compactDisplay: "long"` spells
 * the scale out ("1.5 million") for an `aria-label`; the default is "short". The locale
 * defaults to the runtime's (pass one for server rendering), and an invalid one falls
 * back to it. Returns `""` for a missing or non-finite value.
 *
 * @example formatCompactNumber(1_500_000, { locale: "en-US" }) // "1.5M"
 */
export function formatCompactNumber(
  value: number | null | undefined,
  options?: FormatCompactNumberOptions | null,
): string {
  if (!isNumber(value)) return "";
  return (
    createNumberFormat(options?.locale, {
      notation: "compact",
      compactDisplay: options?.compactDisplay === "long" ? "long" : "short",
      maximumFractionDigits: 1,
    })?.format(value) ?? ""
  );
}
