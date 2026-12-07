/**
 * A random integer between `min` and `max`, both inclusive, in either order. Fractional
 * bounds round inwards (`1.5` to `3` gives 2 or 3); `NaN` when a bound is not finite or
 * no integer lies between them. `Math.random`-based — for presentation, not security.
 *
 * @example getRandomNumberBetween(1, 6) // 4
 */
export function getRandomNumberBetween(min: number, max: number): number {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return Number.NaN;
  const low = Math.ceil(Math.min(min, max));
  const high = Math.floor(Math.max(min, max));
  if (low > high) return Number.NaN;
  return Math.floor(Math.random() * (high - low + 1)) + low;
}
