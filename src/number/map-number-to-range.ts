export interface MapNumberToRangeOptions {
  fromMin: number;
  fromMax: number;
  toMin: number;
  toMax: number;
}

/**
 * Maps a number linearly from one range onto another, extrapolating outside the input
 * range rather than clamping; an inverted target range maps in reverse. An empty input
 * range (`fromMin` equal to `fromMax`) has no slope, so it gives `NaN`, as do a missing
 * bound, `null` options and a non-number value.
 *
 * @example mapNumberToRange(5, { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 }) // 50
 */
export function mapNumberToRange(
  value: number | null | undefined,
  options: MapNumberToRangeOptions | null | undefined,
): number {
  const fromMin = options?.fromMin;
  const fromMax = options?.fromMax;
  const toMin = options?.toMin;
  const toMax = options?.toMax;
  if (
    typeof value !== "number" ||
    typeof fromMin !== "number" ||
    typeof fromMax !== "number" ||
    typeof toMin !== "number" ||
    typeof toMax !== "number" ||
    fromMin === fromMax
  )
    return Number.NaN;
  return ((value - fromMin) * (toMax - toMin)) / (fromMax - fromMin) + toMin;
}
