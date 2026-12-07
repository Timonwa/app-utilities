import { differenceInCalendarDays } from "date-fns";
import { readIsoString } from "./_shared.js";

/**
 * Whole local calendar days between two ISO strings, always positive; a bare YYYY-MM-DD
 * is that calendar day, and the time of day never adds a partial day. `NaN` when either
 * isn't ISO or is `null`.
 *
 * @example getDaysBetweenIsoDates("2024-01-15", "2024-01-20") // 5
 */
export function getDaysBetweenIsoDates(
  isoA: string | null | undefined,
  isoB: string | null | undefined,
): number {
  const dateA = readIsoString(isoA);
  const dateB = readIsoString(isoB);
  if (!dateA || !dateB) return Number.NaN;
  return Math.abs(differenceInCalendarDays(dateB, dateA));
}
