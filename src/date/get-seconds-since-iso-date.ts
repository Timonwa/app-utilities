import { getMillisElapsed, readIsoString } from "./_shared.js";

/**
 * Whole seconds from an ISO string until now, or 0 while it is still ahead. Rounds down,
 * so a second counts only once it is complete. A bare YYYY-MM-DD means local midnight.
 * `NaN` for a string that isn't ISO or `null`.
 *
 * @example getSecondsSinceIsoDate(new Date(Date.now() - 90_000).toISOString()) // 90
 */
export function getSecondsSinceIsoDate(isoString: string | null | undefined): number {
  return Math.floor(getMillisElapsed(readIsoString(isoString)) / 1000);
}
