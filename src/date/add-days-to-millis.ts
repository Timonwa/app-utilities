import { addDaysInTimeZone, isTimeZoneGiven, readMillis } from "./_shared.js";
import { MILLIS_PER_DAY } from "./millis-constants.js";

export interface AddDaysToMillisOptions {
  /** Counts calendar days in this IANA zone; without one, a day is exactly 24 hours. */
  timeZone?: string;
}

/**
 * Adds days to a millis timestamp. Without `timeZone` a day is exactly 24 hours, so the
 * wall time moves an hour across DST; with one it adds calendar days on that zone's wall
 * clock, keeping the time of day. Either way a fraction adds that share of 24 hours.
 * `NaN` for `null`, an invalid timestamp with a zone, or an unknown zone.
 *
 * @example addDaysToMillis(Date.UTC(2024, 0, 15), 5) // 1705708800000
 */
export function addDaysToMillis(
  millis: number | null | undefined,
  days: number,
  options?: AddDaysToMillisOptions,
): number {
  const timeZone = options?.timeZone;
  if (!isTimeZoneGiven(timeZone)) return (millis ?? Number.NaN) + days * MILLIS_PER_DAY;
  return addDaysInTimeZone(readMillis(millis), days, timeZone).getTime();
}
