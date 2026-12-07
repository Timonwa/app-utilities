import { readMillis } from "./_shared.js";
import { formatDateToRelative } from "./format-date-to-relative.js";

/**
 * A millis timestamp as localized relative time — "2 hours ago", "in 3 days". `locale`
 * defaults to the runtime's. `""` for `null`, `NaN`, millis beyond a Date's range or an
 * invalid locale.
 *
 * @example formatMillisToRelative(Date.now() - 7_200_000, "en") // "2 hours ago"
 */
export function formatMillisToRelative(
  millis: number | null | undefined,
  locale?: string,
): string {
  return formatDateToRelative(readMillis(millis), locale);
}
