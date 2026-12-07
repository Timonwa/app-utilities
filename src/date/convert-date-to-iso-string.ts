import { toIsoStringOrEmpty } from "./_shared.js";

/**
 * Converts a Date to a full ISO 8601 string in UTC. `""` for an Invalid Date or `null`,
 * where `toISOString()` would throw.
 *
 * @example convertDateToIsoString(new Date(Date.UTC(2024, 0, 15, 10, 30))) // "2024-01-15T10:30:00.000Z"
 */
export function convertDateToIsoString(date: Date | null | undefined): string {
  return toIsoStringOrEmpty(date ?? null);
}
