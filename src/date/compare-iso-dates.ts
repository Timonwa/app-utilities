import { compareTimesInvalidLast, readIsoString } from "./_shared.js";

/**
 * Comparator for ISO strings — -1, 0 or 1, so `isoStrings.sort(compareIsoDates)` ascends.
 * A bare YYYY-MM-DD means local midnight, so it sorts correctly against local date-times.
 * A string that isn't ISO, or `null`, sorts last, and two of them compare equal.
 *
 * @example compareIsoDates("2024-01-15", "2024-01-16") // -1
 */
export function compareIsoDates(
  isoA: string | null | undefined,
  isoB: string | null | undefined,
): number {
  return compareTimesInvalidLast(
    readIsoString(isoA)?.getTime(),
    readIsoString(isoB)?.getTime(),
  );
}
