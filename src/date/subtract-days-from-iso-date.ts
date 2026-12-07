import { addDaysToIsoDate } from "./add-days-to-iso-date.js";

export interface SubtractDaysFromIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Subtracts calendar days from an ISO string, keeping the time of day; a fraction then
 * subtracts that share of 24 hours. Uses the runtime's local time zone, or `timeZone`'s
 * wall clock when given (a string with no offset is then read there too). `""` for a
 * string that isn't ISO, `null` or an unknown zone.
 *
 * @example subtractDaysFromIsoDate("2024-01-15T12:00:00.000Z", 5) // "2024-01-10T12:00:00.000Z"
 */
export function subtractDaysFromIsoDate(
  isoString: string | null | undefined,
  days: number,
  options?: SubtractDaysFromIsoDateOptions,
): string {
  return addDaysToIsoDate(isoString, -days, options);
}
