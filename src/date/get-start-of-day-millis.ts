import { getStartOfDayInTimeZone, isTimeZoneGiven, readMillis } from "./_shared.js";

export interface GetStartOfDayMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The first instant (00:00:00.000) of the calendar day holding a millis timestamp, in the
 * runtime's local time zone or in `timeZone` when given. `NaN` for `null`, an invalid
 * timestamp or an unknown zone.
 *
 * @example getStartOfDayMillis(1705332600000, { timeZone: "UTC" }) // 1705276800000
 */
export function getStartOfDayMillis(
  millis: number | null | undefined,
  options?: GetStartOfDayMillisOptions,
): number {
  const date = readMillis(millis);
  const timeZone = options?.timeZone;
  if (isTimeZoneGiven(timeZone)) return getStartOfDayInTimeZone(date, timeZone);
  if (!date) return Number.NaN;
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}
