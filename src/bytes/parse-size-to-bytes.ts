import { isByteUnit, UNIT_MULTIPLIERS } from "./_shared.js";

// One number with at most one "." then a unit (KB or the IEC KiB); no two parts can match
// the same character, so the match is linear.
const SIZE_PATTERN = /^(\d+(?:\.\d*)?|\.\d+)\s*(?:([KMGTP])i?B|B)$/i;

/**
 * Parses a human-written size into bytes, in binary units: KB and KiB are both 1024
 * bytes, MB and MiB 1024², up to PB. Units are case-insensitive. Returns `null` rather
 * than a guess when the string isn't a size or the result passes
 * `Number.MAX_SAFE_INTEGER`, so a caller can tell "0 bytes" from "unparseable".
 *
 * @example parseSizeToBytes("1.5 MB") // 1572864
 * @example parseSizeToBytes("500kb") // 512000
 * @example parseSizeToBytes("about 2 gigs") // null
 */
export function parseSizeToBytes(size: string | null | undefined): number | null {
  const match = SIZE_PATTERN.exec(String(size ?? "").trim());
  if (!match) return null;

  const value = Number(match[1]);
  const unit = `${match[2] ?? ""}B`.toUpperCase();
  if (!Number.isFinite(value) || !isByteUnit(unit)) return null;

  const bytes = Math.round(value * UNIT_MULTIPLIERS[unit]);
  return Number.isSafeInteger(bytes) ? bytes : null;
}
