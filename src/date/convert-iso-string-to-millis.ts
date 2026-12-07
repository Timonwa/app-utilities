import { readIsoString } from "./_shared.js";

/**
 * ISO string to Unix milliseconds, reading it exactly as `convertISOStringToDate` does: a
 * bare YYYY-MM-DD is local midnight. Returns `null` for `null` or a string that isn't ISO
 * rather than `NaN`, which silently poisons every arithmetic that touches it.
 *
 * @example convertISOStringToMillis("1970-01-01T00:00:01.000Z") // 1000
 */
export function convertISOStringToMillis(
  isoString: string | null | undefined,
): number | null {
  return readIsoString(isoString)?.getTime() ?? null;
}
