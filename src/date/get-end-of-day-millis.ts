import { getStartOfDayInTimeZone, isTimeZoneGiven, readMillis } from "./_shared.js";

export interface GetEndOfDayMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The last instant (23:59:59.999) of the calendar day holding a millis timestamp, in the
 * runtime's local time zone or in `timeZone` when given. `NaN` for `null`, an invalid
 * timestamp or an unknown zone.
 *
 * @example getEndOfDayMillis(1705332600000, { timeZone: "UTC" }) // 1705363199999
 */
export function getEndOfDayMillis(
  millis: number | null | undefined,
  options?: GetEndOfDayMillisOptions,
): number {
  const date = readMillis(millis);
  const timeZone = options?.timeZone;
  if (isTimeZoneGiven(timeZone)) return getStartOfDayInTimeZone(date, timeZone, 1) - 1;
  if (!date) return Number.NaN;
  date.setHours(23, 59, 59, 999);
  return date.getTime();
}
