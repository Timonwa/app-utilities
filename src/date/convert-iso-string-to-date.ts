import { readIsoString } from "./_shared.js";

/**
 * Converts an ISO 8601 string — extended or basic, including week and ordinal dates — to
 * a Date: a date with no time, or a time with no offset, is local time; a Z or offset
 * gives that exact instant. `null` for `null`, other date formats and impossible dates
 * like 2024-02-31, the same inputs `convertIsoStringToMillis` rejects.
 *
 * @example convertIsoStringToDate("2024-01-15T10:30:00.000Z")?.getTime() // 1705314600000
 */
export function convertIsoStringToDate(
  isoString: string | null | undefined,
): Date | null {
  return readIsoString(isoString);
}
