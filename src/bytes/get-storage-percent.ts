import { clampFractionDigits, roundHalfAwayFromZero } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";

export interface GetStoragePercentOptions {
  /** Decimal places, clamped to 0–100 and rounded half away from zero. Defaults to 0. */
  decimals?: number;
}

/**
 * How much of a quota is used, as a percentage rounded half away from zero to whole
 * percent by default — so 999 of 1000 is 100; pass `decimals: 1` for 99.9. A limit of
 * zero or less, or a non-finite input, reads as 0% rather than dividing by it, because
 * "no quota" is not "completely full". Over quota goes past 100.
 *
 * @example getStoragePercent(512, 1024) // 50
 */
export function getStoragePercent(
  used: number | null | undefined,
  limit: number | null | undefined,
  options?: GetStoragePercentOptions | null,
): number {
  if (!isNumber(used) || !isNumber(limit) || limit <= 0) return 0;
  const digits = clampFractionDigits(options?.decimals ?? 0, 0);
  return roundHalfAwayFromZero((used / limit) * 100, digits);
}
