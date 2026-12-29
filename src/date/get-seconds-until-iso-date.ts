import { getMillisLeft, readIsoString } from "./_shared.js";

/**
 * Whole seconds from now until an ISO string, or 0 once it has passed. Rounds up, so it
 * reaches 0 only when the moment arrives. A bare YYYY-MM-DD means local midnight. `NaN`
 * for a string that isn't ISO or `null`.
 *
 * @example getSecondsUntilIsoDate(new Date(Date.now() + 90_000).toISOString()) // 90
 */
export function getSecondsUntilIsoDate(isoString: string | null | undefined): number {
  return Math.ceil(getMillisLeft(readIsoString(isoString)) / 1000);
}
