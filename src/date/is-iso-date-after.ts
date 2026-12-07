import { readIsoString } from "./_shared.js";

/**
 * Checks whether one ISO string is strictly after another; a bare YYYY-MM-DD means local
 * midnight. `false` when either isn't ISO or is `null`.
 *
 * @example isISODateAfter("2024-01-16", "2024-01-15") // true
 */
export function isISODateAfter(
  isoA: string | null | undefined,
  isoB: string | null | undefined,
): boolean {
  const dateA = readIsoString(isoA);
  const dateB = readIsoString(isoB);
  return dateA !== null && dateB !== null && dateA.getTime() > dateB.getTime();
}
