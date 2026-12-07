import { addMinutesToISODate } from "./add-minutes-to-iso-date.js";

/**
 * Subtracts minutes from an ISO string and returns a full ISO string; `""` for a string
 * that isn't ISO or `null`.
 *
 * @example subtractMinutesFromISODate("2024-01-15T10:30:00.000Z", 20) // "2024-01-15T10:10:00.000Z"
 */
export function subtractMinutesFromISODate(
  isoString: string | null | undefined,
  minutes: number,
): string {
  return addMinutesToISODate(isoString, -minutes);
}
