import { readMillis } from "./_shared.js";

/**
 * Converts milliseconds since the Unix epoch to seconds. Exact, so 1500 is 1.5; wrap it in
 * `Math.floor` for an API that takes whole seconds. `NaN` for `null`, `NaN` or millis
 * beyond a Date's range, never the epoch.
 *
 * @example convertMillisToUnixSeconds(1705276800000) // 1705276800
 */
export function convertMillisToUnixSeconds(millis: number | null | undefined): number {
  const date = readMillis(millis);
  return date ? date.getTime() / 1000 : Number.NaN;
}
