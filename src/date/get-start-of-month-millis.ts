import { getStartOfMonthInTimeZone, isTimeZoneGiven, readMillis } from "./_shared.js";

export interface GetStartOfMonthMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The first instant of the month holding a millis timestamp, in the runtime's local time
 * zone or in `timeZone` when given, so a server and a browser agree. `NaN` for `null`, an
 * invalid timestamp or an unknown zone.
 *
 * @example getStartOfMonthMillis(1705276800000, { timeZone: "UTC" }) // 1704067200000
 */
export function getStartOfMonthMillis(
  millis: number | null | undefined,
  options?: GetStartOfMonthMillisOptions,
): number {
  const date = readMillis(millis);
  const timeZone = options?.timeZone;
  if (isTimeZoneGiven(timeZone)) return getStartOfMonthInTimeZone(date, timeZone);
  if (!date) return Number.NaN;
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}
