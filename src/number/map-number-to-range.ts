export interface MapNumberToRangeOptions {
  fromMin: number;
  fromMax: number;
  toMin: number;
  toMax: number;
}

/**
 * Maps a number linearly from one range onto another, extrapolating outside the input
 * range rather than clamping; an inverted target range maps in reverse. An empty input
 * range (`fromMin` equal to `fromMax`) has no slope, so it gives `NaN`.
 *
 * @example mapNumberToRange(5, { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 }) // 50
 */
export function mapNumberToRange(
  value: number,
  options: MapNumberToRangeOptions,
): number {
  const { fromMin, fromMax, toMin, toMax } = options;
  if (fromMin === fromMax) return Number.NaN;
  return ((value - fromMin) * (toMax - toMin)) / (fromMax - fromMin) + toMin;
}
