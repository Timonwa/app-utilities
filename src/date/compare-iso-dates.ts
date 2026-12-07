import { readIsoString } from "./_shared.js";

/**
 * Comparator for ISO strings — -1, 0 or 1, so `isoStrings.sort(compareISODates)` ascends.
 * A bare YYYY-MM-DD means local midnight, so it sorts correctly against local date-times.
 * A string that isn't ISO compares as 0.
 *
 * @example compareISODates("2024-01-15", "2024-01-16") // -1
 */
export function compareISODates(
  isoA: string | null | undefined,
  isoB: string | null | undefined,
): number {
  const timeA = readIsoString(isoA)?.getTime() ?? Number.NaN;
  const timeB = readIsoString(isoB)?.getTime() ?? Number.NaN;
  if (timeA < timeB) return -1;
  if (timeA > timeB) return 1;
  return 0;
}
