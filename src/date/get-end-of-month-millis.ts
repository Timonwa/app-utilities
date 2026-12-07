import { getStartOfMonthInTimeZone, isTimeZoneGiven, readMillis } from "./_shared.js";

export interface GetEndOfMonthMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The last instant (23:59:59.999 on the last day) of the month holding a millis timestamp,
 * in the runtime's local time zone or in `timeZone` when given. `NaN` for `null`, an
 * invalid timestamp or an unknown zone.
 *
 * @example getEndOfMonthMillis(1705276800000, { timeZone: "UTC" }) // 1706745599999
 */
export function getEndOfMonthMillis(
  millis: number | null | undefined,
  options?: GetEndOfMonthMillisOptions,
): number {
  const date = readMillis(millis);
  const timeZone = options?.timeZone;
  if (isTimeZoneGiven(timeZone)) return getStartOfMonthInTimeZone(date, timeZone, 1) - 1;
  if (!date) return Number.NaN;
  date.setMonth(date.getMonth() + 1, 0);
  date.setHours(23, 59, 59, 999);
  return date.getTime();
}
