import { getMillisLeft, readIsoString } from "./_shared.js";

/**
 * Milliseconds from now until an ISO string, or 0 once it has passed. A bare YYYY-MM-DD
 * means local midnight. `NaN` for a string that isn't ISO or `null`.
 *
 * @example getMillisUntilIsoDate(new Date(Date.now() + 90_000).toISOString()) // 90000
 */
export function getMillisUntilIsoDate(isoString: string | null | undefined): number {
  return getMillisLeft(readIsoString(isoString));
}
