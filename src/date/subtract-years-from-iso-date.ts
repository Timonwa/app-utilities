import { addYearsToIsoDate } from "./add-years-to-iso-date.js";

export interface SubtractYearsFromIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Subtracts calendar years from an ISO string, clamping Feb 29 to Feb 28 in a non-leap
 * target year. Uses the runtime's local time zone, so a UTC server and a New York browser
 * can disagree; a `timeZone` gives one answer everywhere and reads a string with no
 * offset there, with the same DST rule as `addYearsToIsoDate`. `""` for a string that
 * isn't ISO, `null` or an unknown zone.
 *
 * @example subtractYearsFromIsoDate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2023-02-28T12:00:00.000Z"
 */
export function subtractYearsFromIsoDate(
  isoString: string | null | undefined,
  years: number,
  options?: SubtractYearsFromIsoDateOptions,
): string {
  return addYearsToIsoDate(isoString, -years, options);
}
