import {
  addDaysInLocalTime,
  addDaysInTimeZone,
  isTimeZoneGiven,
  readIsoStringInTimeZone,
  toIsoStringOrEmpty,
} from "./_shared.js";

export interface AddDaysToIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Adds calendar days to an ISO string, keeping the time of day, and returns a full ISO
 * string; a fraction then adds that share of 24 hours. Uses the runtime's local zone, or
 * `timeZone`'s wall clock when given (a string with no offset is then read there too), so
 * a server and a browser agree across DST. `""` for a string that isn't ISO, `null`, an
 * unknown zone or a result out of range.
 *
 * @example addDaysToIsoDate("2024-01-15T12:00:00.000Z", 5) // "2024-01-20T12:00:00.000Z"
 */
export function addDaysToIsoDate(
  isoString: string | null | undefined,
  days: number,
  options?: AddDaysToIsoDateOptions,
): string {
  const timeZone = options?.timeZone;
  const date = readIsoStringInTimeZone(isoString, timeZone);
  if (!date) return "";
  return toIsoStringOrEmpty(
    isTimeZoneGiven(timeZone)
      ? addDaysInTimeZone(date, days, timeZone)
      : addDaysInLocalTime(date, days),
  );
}
