import { readTimeStringComponents } from "./_shared.js";

/**
 * Parses an HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit hour is allowed) into
 * numbers, with seconds `0` when absent. `null` for anything `isValidTimeString` rejects —
 * `"25:00"`, `"2:30 PM"`, `""`, `null` — never a guessed zero.
 *
 * @example parseTimeString("14:30") // { hours: 14, minutes: 30, seconds: 0 }
 */
export function parseTimeString(
  timeString: string | null | undefined,
): { hours: number; minutes: number; seconds: number } | null {
  return readTimeStringComponents(timeString);
}
