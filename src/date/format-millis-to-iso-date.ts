import { readMillis, toLocalIsoDate } from "./_shared.js";

/**
 * The LOCAL calendar date of a millis timestamp as YYYY-MM-DD — same local-not-UTC rule
 * as `formatDateToIsoDate`. `""` for `null`, `NaN`, or millis beyond a Date's range.
 *
 * @example formatMillisToIsoDate(new Date(2024, 0, 15).getTime()) // "2024-01-15"
 */
export function formatMillisToIsoDate(millis: number | null | undefined): string {
  return toLocalIsoDate(readMillis(millis));
}
