import { clampFractionDigits } from "../number/_shared.js";
import { isNumber } from "../number/is-number.js";
import type { ByteUnit } from "./_shared.js";
import { BYTES_IN_KB, UNIT_MULTIPLIERS } from "./_shared.js";

/**
 * Picks the largest unit the value fits into and formats it for display, with 2 decimals
 * by default. Returns `""` for a missing or non-finite size, `"0.00 B"` for zero or a
 * negative one, and clamps `decimals` to 0–100 instead of throwing.
 *
 * @example formatBytes(1572864) // "1.50 MB"
 * @example formatBytes(1572864, 0) // "2 MB"
 */
export function formatBytes(bytes: number | null | undefined, decimals = 2): string {
  if (!isNumber(bytes)) return "";
  const units = Object.keys(UNIT_MULTIPLIERS) as ByteUnit[];
  const digits = clampFractionDigits(decimals, 2);

  // log(0) is -Infinity, and a negative size is not a size.
  if (bytes <= 0) return `${(0).toFixed(digits)} B`;

  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(BYTES_IN_KB)),
    units.length - 1,
  );

  return `${(bytes / BYTES_IN_KB ** exponent).toFixed(digits)} ${units[exponent]}`;
}
