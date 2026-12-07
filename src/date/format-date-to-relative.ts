import {
  createWithLocaleFallback,
  formatRelativeTimeInEnglish,
  getRelativeTimeAmount,
  readValidDate,
} from "./_shared.js";

export interface FormatDateToRelativeOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
}

/**
 * Localized relative time through `Intl.RelativeTimeFormat` — "2 hours ago", "in 3 days",
 * "yesterday", "now". `locale` defaults to the runtime's, which an invalid one falls back
 * to. English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes);
 * install a polyfill there. Rounds to the nearest unit and carries a full one up, so 59.6
 * seconds is "1 minute ago". `""` for an invalid date or `null`.
 *
 * @example formatDateToRelative(new Date(Date.now() - 3_600_000), { locale: "en" }) // "1 hour ago"
 */
export function formatDateToRelative(
  date: Date | null | undefined,
  options?: FormatDateToRelativeOptions | null,
): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  const { value, unit } = getRelativeTimeAmount(
    (validDate.getTime() - Date.now()) / 1000,
  );
  const formatter =
    typeof Intl.RelativeTimeFormat === "function"
      ? createWithLocaleFallback(
          (locale) => new Intl.RelativeTimeFormat(locale, { numeric: "auto" }),
          options?.locale,
        )
      : null;
  return formatter
    ? formatter.format(value, unit)
    : formatRelativeTimeInEnglish(value, unit, "long");
}
