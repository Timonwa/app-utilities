import { readIsoString } from "./_shared.js";

/**
 * Converts an ISO 8601 string to Unix seconds, reading it exactly as
 * `convertIsoStringToDate` does: a bare YYYY-MM-DD is local midnight. Milliseconds stay as
 * a fraction. `null` for `null` or a string that isn't ISO, rather than `NaN`, which
 * silently poisons any arithmetic.
 *
 * @example convertIsoStringToUnixSeconds("2024-01-15T00:00:00.000Z") // 1705276800
 */
export function convertIsoStringToUnixSeconds(
  isoString: string | null | undefined,
): number | null {
  const date = readIsoString(isoString);
  return date ? date.getTime() / 1000 : null;
}
