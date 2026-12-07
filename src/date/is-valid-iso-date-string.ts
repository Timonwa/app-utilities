import { readIsoString } from "./_shared.js";

/**
 * Checks for a real ISO 8601 date-time — any ISO date, a "T" and a time, with an optional
 * Z or offset. It rejects bare dates (that is `isValidISODate`'s check), a space instead
 * of the T, other date formats such as "Thu Jan 15 2024", impossible dates like
 * 2024-02-31, and `null`.
 *
 * @example isValidISODateString("2024-01-15T10:30:00.000Z") // true
 */
export function isValidISODateString(str: string | null | undefined): boolean {
  // In a string the reader accepts, a T can only be the date-time separator.
  return typeof str === "string" && str.includes("T") && readIsoString(str) !== null;
}
