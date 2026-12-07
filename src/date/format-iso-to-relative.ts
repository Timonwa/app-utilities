import { readIsoString } from "./_shared.js";
import { formatDateToRelative } from "./format-date-to-relative.js";

/**
 * Relative time from an ISO string — one implementation for the whole package, so the
 * Date and ISO versions can never drift apart. A bare YYYY-MM-DD counts from local
 * midnight. `""` for a string that isn't ISO, `null` or an invalid locale.
 *
 * @example formatISOToRelative(new Date(Date.now() - 7_200_000).toISOString(), "en") // "2 hours ago"
 */
export function formatISOToRelative(
  isoString: string | null | undefined,
  locale?: string,
): string {
  return formatDateToRelative(readIsoString(isoString), locale);
}
