import { formatDateWithIntl, readIsoString } from "./_shared.js";

/**
 * An ISO string as a localized numeric date — "1/15/24" in en-US. A bare YYYY-MM-DD is
 * that calendar day in every time zone. `""` for a string that isn't ISO, `null` or an
 * invalid locale.
 *
 * @example formatISOToShortDate("2024-01-15") // "1/15/24"
 */
export function formatISOToShortDate(
  isoString: string | null | undefined,
  locale: string = "en-US",
): string {
  return formatDateWithIntl(readIsoString(isoString), locale, {
    year: "2-digit",
    month: "numeric",
    day: "numeric",
  });
}
