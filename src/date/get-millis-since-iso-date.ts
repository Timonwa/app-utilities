import { getMillisElapsed, readIsoString } from "./_shared.js";

/**
 * Milliseconds from an ISO string until now, or 0 while it is still ahead. A bare
 * YYYY-MM-DD means local midnight. `NaN` for a string that isn't ISO or `null`.
 *
 * @example getMillisSinceIsoDate(new Date(Date.now() - 90_000).toISOString()) // 90000
 */
export function getMillisSinceIsoDate(isoString: string | null | undefined): number {
  return getMillisElapsed(readIsoString(isoString));
}
