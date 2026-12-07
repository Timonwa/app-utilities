import { readTimeStringComponents } from "./_shared.js";

/**
 * Checks whether a string is a valid HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit
 * hour is allowed). `false` for anything else, including `"24:00"` and `null`.
 *
 * @example isValidTimeString("25:00") // false
 */
export function isValidTimeString(timeString: string | null | undefined): boolean {
  return readTimeStringComponents(timeString) !== null;
}
