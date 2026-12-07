import { readIsoString } from "./_shared.js";

/**
 * Converts an ISO 8601 string to Unix milliseconds, reading it exactly as
 * `convertIsoStringToDate` does: a bare YYYY-MM-DD is local midnight. `null` for `null` or
 * a string that isn't ISO, rather than `NaN`, which silently poisons any arithmetic.
 *
 * @example convertIsoStringToMillis("1970-01-01T00:00:01.000Z") // 1000
 */
export function convertIsoStringToMillis(
  isoString: string | null | undefined,
): number | null {
  return readIsoString(isoString)?.getTime() ?? null;
}
