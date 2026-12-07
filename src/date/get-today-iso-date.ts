import { formatDateToIsoDate } from "./format-date-to-iso-date.js";

export interface GetTodayIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Today's calendar date as YYYY-MM-DD in the runtime's local time zone, or in `timeZone`
 * when given — never the UTC date, which is a different day for part of every evening or
 * morning. `""` for an unknown zone.
 *
 * @example getTodayIsoDate({ timeZone: "Africa/Lagos" }) // "2026-12-07"
 */
export function getTodayIsoDate(options?: GetTodayIsoDateOptions): string {
  return formatDateToIsoDate(new Date(), options);
}
