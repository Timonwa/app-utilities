import { readMillis } from "./_shared.js";
import { formatDateToRelativeShort } from "./format-date-to-relative-short.js";

/**
 * A millis timestamp as compact relative time — "5m ago", "in 3d", or "now" within half a
 * second. English only, like `formatDateToRelativeShort`. `""` for `null`, `NaN` or
 * millis beyond a Date's range.
 *
 * @example formatMillisToRelativeShort(Date.now() - 300_000) // "5m ago"
 */
export function formatMillisToRelativeShort(millis: number | null | undefined): string {
  return formatDateToRelativeShort(readMillis(millis));
}
