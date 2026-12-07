import { addMinutesToIsoDate } from "./add-minutes-to-iso-date.js";

/**
 * Subtracts exact minutes from an ISO string and returns a full ISO string, so the result
 * is right across a DST change; `""` for a string that isn't ISO or `null`.
 *
 * @example subtractMinutesFromIsoDate("2024-01-15T10:30:00.000Z", 20) // "2024-01-15T10:10:00.000Z"
 */
export function subtractMinutesFromIsoDate(
  isoString: string | null | undefined,
  minutes: number,
): string {
  return addMinutesToIsoDate(isoString, -minutes);
}
