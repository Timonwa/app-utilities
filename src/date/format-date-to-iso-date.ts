import {
  getZonedDateParts,
  isTimeZoneGiven,
  padNumber,
  toLocalIsoDate,
} from "./_shared.js";

export interface FormatDateToIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The calendar date of an instant as YYYY-MM-DD — in the runtime's local zone, or in
 * `timeZone` when given, which a server needs because its own zone is usually UTC.
 * Deliberately not `toISOString().slice(0, 10)`, which returns the UTC date: yesterday
 * near midnight anywhere east of UTC. `""` for an invalid date, `null`, or an unknown
 * `timeZone`.
 *
 * @example formatDateToIsoDate(new Date("2026-03-08T23:30:00Z"), { timeZone: "Africa/Lagos" }) // "2026-03-09"
 */
export function formatDateToIsoDate(
  date: Date | null | undefined,
  options?: FormatDateToIsoDateOptions,
): string {
  if (!isTimeZoneGiven(options?.timeZone)) return toLocalIsoDate(date);
  const parts = getZonedDateParts(date ?? new Date(Number.NaN), options.timeZone);
  if (!parts) return "";
  return `${padNumber(parts.year, 4)}-${padNumber(parts.month)}-${padNumber(parts.day)}`;
}
