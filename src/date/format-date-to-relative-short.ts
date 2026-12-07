import {
  createWithLocaleFallback,
  formatRelativeTimeInEnglish,
  getRelativeTimeAmount,
  readValidDate,
} from "./_shared.js";

export interface FormatDateToRelativeShortOptions {
  /** A BCP 47 tag such as "fr". Defaults to "en"; an invalid one gives the runtime's. */
  locale?: string;
}

function createNarrowFormatter(
  locale: string | null | undefined,
  numeric: "auto" | "always",
): Intl.RelativeTimeFormat | null {
  if (typeof Intl.RelativeTimeFormat !== "function") return null;
  return createWithLocaleFallback(
    (attempt) => new Intl.RelativeTimeFormat(attempt, { style: "narrow", numeric }),
    locale,
  );
}

/**
 * Compact relative time for tight UI — "5m ago", "2h ago", "in 3d", or "now" within half a
 * second — through `Intl.RelativeTimeFormat`'s narrow style. `locale` defaults to `"en"`;
 * an invalid one falls back to the runtime's. English where the runtime lacks
 * Intl.RelativeTimeFormat (React Native's Hermes); install a polyfill there. Rounds to the
 * nearest unit and carries a full one up, so 59.6 seconds is "1m ago". `""` for an invalid
 * date or `null`.
 *
 * @example formatDateToRelativeShort(new Date(Date.now() - 300_000)) // "5m ago"
 */
export function formatDateToRelativeShort(
  date: Date | null | undefined,
  options?: FormatDateToRelativeShortOptions | null,
): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  const locale = options?.locale ?? "en";
  const { value, unit } = getRelativeTimeAmount(
    (validDate.getTime() - Date.now()) / 1000,
  );
  // "auto" only at zero, for "now"; elsewhere it would turn -1 day into "yesterday".
  if (value === 0)
    return createNarrowFormatter(locale, "auto")?.format(0, "second") ?? "now";
  const formatter = createNarrowFormatter(locale, "always");
  return formatter
    ? formatter.format(value, unit)
    : formatRelativeTimeInEnglish(value, unit, "narrow");
}
