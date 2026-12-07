import { roundHalfAwayFromZero } from "./_shared.js";

export interface CalculateNumberPercentageOptions {
  /** Decimal places. Defaults to 2; a non-finite count gives `NaN`. */
  decimals?: number;
}

/**
 * Returns what percentage a value is of a total, rounded half away from zero to 2
 * decimals by default. A zero total gives 0 rather than dividing by it, so an empty
 * progress bar reads 0%; a non-finite input or `decimals` gives `NaN`.
 *
 * @example calculateNumberPercentage(1, 3, { decimals: 1 }) // 33.3
 */
export function calculateNumberPercentage(
  value: number,
  total: number,
  options?: CalculateNumberPercentageOptions | null,
): number {
  if (!Number.isFinite(value) || !Number.isFinite(total)) return Number.NaN;
  if (total === 0) return 0;
  return roundHalfAwayFromZero((value / total) * 100, options?.decimals ?? 2);
}
