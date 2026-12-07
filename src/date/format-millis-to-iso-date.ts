import { readMillis } from "./_shared.js";
import { formatDateToIsoDate } from "./format-date-to-iso-date.js";

export interface FormatMillisToIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The calendar date of a millis timestamp as YYYY-MM-DD — in the runtime's local time
 * zone, or in `timeZone` when given; never the UTC date by accident. `""` for `null`,
 * `NaN`, millis beyond a Date's range or an unknown zone.
 *
 * @example formatMillisToIsoDate(Date.UTC(2026, 2, 8, 23, 30), { timeZone: "Africa/Lagos" }) // "2026-03-09"
 */
export function formatMillisToIsoDate(
  millis: number | null | undefined,
  options?: FormatMillisToIsoDateOptions,
): string {
  return formatDateToIsoDate(readMillis(millis), options);
}
