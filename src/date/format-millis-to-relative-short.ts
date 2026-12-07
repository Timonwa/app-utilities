import { readMillis } from "./_shared.js";
import { formatDateToRelativeShort } from "./format-date-to-relative-short.js";

/**
 * Formats a millis timestamp as a short relative time like "5m ago". `""` for `null`,
 * `NaN` or millis beyond a Date's range.
 *
 * @example formatMillisToRelativeShort(Date.now() - 300_000) // "5m ago"
 */
export function formatMillisToRelativeShort(millis: number | null | undefined): string {
  return formatDateToRelativeShort(readMillis(millis));
}
