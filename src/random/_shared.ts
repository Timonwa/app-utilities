/** Uppercase letters and digits without the look-alikes I, L, O, 0 and 1. */
export const READABLE_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

// The Web Crypto spec caps one `getRandomValues` call at 65 536 bytes.
const MAX_RANDOM_BYTES_PER_CALL = 65_536;

/** A whole, non-negative length: fractions floor, and negatives, `NaN` and infinities are 0. */
export function toWholeLength(length: unknown): number {
  const value = Number(length);
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

/** A crypto-random string of `length` characters drawn uniformly from `alphabet` (at most 256). */
export function buildCryptoRandomString(length: number, alphabet: string): string {
  // Bytes at or above the largest multiple of the alphabet size would favour its first
  // characters, so they are discarded and the buffer refilled.
  const acceptLimit = Math.floor(256 / alphabet.length) * alphabet.length;
  const characters: string[] = [];
  let buffer = new Uint8Array(0);
  let cursor = 0;
  while (characters.length < length) {
    if (cursor >= buffer.length) {
      buffer = new Uint8Array(
        Math.min(length - characters.length, MAX_RANDOM_BYTES_PER_CALL),
      );
      crypto.getRandomValues(buffer);
      cursor = 0;
    }
    const byte = buffer[cursor] ?? acceptLimit;
    cursor += 1;
    if (byte < acceptLimit) characters.push(alphabet.charAt(byte % alphabet.length));
  }
  return characters.join("");
}

export interface ReadableCodeShape {
  length: number;
  groupSize: number;
  separator: string;
}

/** The normalized shape of a readable code: grouping is off (`groupSize` 0) when the group
 *  would hold the whole code. */
export function readReadableCodeShape(
  options: { length?: number; groupSize?: number; separator?: string } | null | undefined,
): ReadableCodeShape {
  const { length = 8, groupSize = 4, separator = "-" } = options ?? {};
  const wholeLength = toWholeLength(length);
  const group = toWholeLength(groupSize);
  return {
    length: wholeLength,
    groupSize: group >= wholeLength ? 0 : group,
    separator: String(separator ?? ""),
  };
}

/** Joins `characters` in runs of `groupSize` with `separator`; a partial last run stays as it is. */
export function groupCharacters(characters: string, shape: ReadableCodeShape): string {
  if (shape.groupSize === 0) return characters;
  const groups: string[] = [];
  for (let start = 0; start < characters.length; start += shape.groupSize) {
    groups.push(characters.slice(start, start + shape.groupSize));
  }
  return groups.join(shape.separator);
}
