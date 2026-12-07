import { addDaysToISODate } from "./add-days-to-iso-date.js";

/**
 * Subtracts calendar days from an ISO string on the runtime's local calendar; `""` for a
 * string that isn't ISO or `null`.
 *
 * @example subtractDaysFromISODate("2024-01-15T12:00:00.000Z", 5) // "2024-01-10T12:00:00.000Z"
 */
export function subtractDaysFromISODate(
  isoString: string | null | undefined,
  days: number,
): string {
  return addDaysToISODate(isoString, -days);
}
