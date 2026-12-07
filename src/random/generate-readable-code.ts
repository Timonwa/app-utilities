import {
  buildCryptoRandomString,
  groupCharacters,
  READABLE_CODE_ALPHABET,
  readReadableCodeShape,
} from "./_shared.js";

export interface GenerateReadableCodeOptions {
  /** Excludes separators; floored, and "" if negative or non-finite. Defaults to 8. */
  length?: number;
  /** Characters per group. Defaults to 4; 0, or at least `length`, turns grouping off. */
  groupSize?: number;
  /** Placed between groups. Defaults to "-". */
  separator?: string;
}

/**
 * A crypto-random, human-readable code (uppercase letters and digits, no I, L, O, 0 or 1) for
 * share codes and passcodes: `length` (8) characters in groups of `groupSize` (4) joined by
 * `separator` ("-"). A `groupSize` of 0 or at least `length` skips grouping; a fractional
 * length floors, and a negative or non-finite one gives `""`.
 *
 * @example generateReadableCode({ length: 6, groupSize: 3 }) // "K3F-9TX"
 */
export function generateReadableCode(options: GenerateReadableCodeOptions = {}): string {
  const shape = readReadableCodeShape(options);
  return groupCharacters(
    buildCryptoRandomString(shape.length, READABLE_CODE_ALPHABET),
    shape,
  );
}
