import { addMonthsToIsoDate } from "./add-months-to-iso-date.js";

export interface SubtractMonthsFromIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Subtracts calendar months from an ISO string, clamping to the target month's last day
 * (Mar 31 − 1 month is Feb 29). Uses the runtime's local time zone, so a UTC server and a
 * New York browser can disagree; a `timeZone` gives one answer everywhere and reads a
 * string with no offset there, with the same DST rule as `addMonthsToIsoDate`. `""` for
 * a string that isn't ISO, `null` or an unknown zone.
 *
 * @example subtractMonthsFromIsoDate("2024-03-31T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2024-02-29T12:00:00.000Z"
 */
export function subtractMonthsFromIsoDate(
  isoString: string | null | undefined,
  months: number,
  options?: SubtractMonthsFromIsoDateOptions,
): string {
  return addMonthsToIsoDate(isoString, -months, options);
}
