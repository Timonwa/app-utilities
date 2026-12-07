import { readMillis } from "./_shared.js";

/**
 * Checks whether a millis timestamp is strictly in the past; `false` for `null`, `NaN` or
 * millis beyond a Date's range.
 *
 * @example isMillisInPast(Date.UTC(2020, 0, 1)) // true
 */
export function isMillisInPast(millis: number | null | undefined): boolean {
  const date = readMillis(millis);
  return date !== null && date.getTime() < Date.now();
}
