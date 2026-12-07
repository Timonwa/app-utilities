import { readIsoString } from "./_shared.js";

/**
 * Converts an ISO 8601 string — extended or basic, including week and ordinal dates — to
 * a Date: a date with no time, or a time with no offset, is local time; a Z or offset
 * gives that exact instant. Anything else — `null`, other date formats, impossible dates
 * like 2024-02-31 — returns an Invalid Date (check it with `isValidDate`);
 * `convertISOStringToMillis` returns `null` for the same inputs.
 *
 * @example convertISOStringToDate("2024-01-15T10:30:00.000Z").getTime() // 1705314600000
 */
export function convertISOStringToDate(isoString: string | null | undefined): Date {
  return readIsoString(isoString) ?? new Date(Number.NaN);
}
