import { readIsoString } from "./_shared.js";
import { formatDateToRelative } from "./format-date-to-relative.js";

/**
 * An ISO string as localized relative time — "2 hours ago", "in 3 days", "yesterday" —
 * through `formatDateToRelative`, so the two never drift apart. `locale` defaults to the
 * runtime's; a bare YYYY-MM-DD counts from local midnight. `""` for a string that isn't
 * ISO, `null` or an invalid locale.
 *
 * @example formatIsoToRelative(new Date(Date.now() - 7_200_000).toISOString(), "en") // "2 hours ago"
 */
export function formatIsoToRelative(
  isoString: string | null | undefined,
  locale?: string,
): string {
  return formatDateToRelative(readIsoString(isoString), locale);
}
