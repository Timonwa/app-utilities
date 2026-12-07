import { clampFractionDigits } from "../number/_shared.js";
import { formatNumberToDecimal } from "../number/format-number-to-decimal.js";
import { isNumber } from "../number/is-number.js";
import { BYTE_UNITS, BYTES_IN_KB } from "./_shared.js";

export type ByteUnit = (typeof BYTE_UNITS)[number];

/**
 * Formats a size in binary units (1 KB = 1024 B), picking the largest unit the rounded
 * value fits into, with 2 decimals by default — so 1023.999 KB shows as "1.00 MB", not
 * "1024.00 KB". Returns `""` for a missing or non-finite size, `"0.00 B"` for zero or a
 * negative one, and clamps `decimals` to 0–100 instead of throwing.
 *
 * @example formatBytes(1572864) // "1.50 MB"
 * @example formatBytes(1572864, 0) // "2 MB"
 */
export function formatBytes(bytes: number | null | undefined, decimals = 2): string {
  if (!isNumber(bytes)) return "";
  const digits = clampFractionDigits(decimals, 2);
  const largestExponent = BYTE_UNITS.length - 1;

  // A negative size is not a size.
  if (bytes <= 0) return `${formatNumberToDecimal(0, digits)} B`;

  // Dividing by 1024 is exact in binary floating point, unlike Math.log at a boundary.
  let exponent = 0;
  let value = bytes;
  while (value >= BYTES_IN_KB && exponent < largestExponent) {
    value /= BYTES_IN_KB;
    exponent += 1;
  }

  let formatted = formatNumberToDecimal(value, digits);
  // Rounding can carry into the next unit: 1023.999 KB rounds to 1024.00.
  if (Number(formatted) >= BYTES_IN_KB && exponent < largestExponent) {
    exponent += 1;
    formatted = formatNumberToDecimal(value / BYTES_IN_KB, digits);
  }
  return `${formatted} ${BYTE_UNITS[exponent]}`;
}
