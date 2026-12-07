import {
  groupCharacters,
  READABLE_CODE_ALPHABET,
  readReadableCodeShape,
} from "./_shared.js";
import type { GenerateReadableCodeOptions } from "./generate-readable-code.js";

/**
 * Cleans what a user types into a code shaped like `generateReadableCode` with the same
 * options: uppercased, characters outside the readable alphabet dropped, capped at `length`,
 * and the separator put back between groups but never after a partial one, so it can run on
 * every keystroke. `null` reads as `""`.
 *
 * @example sanitizeReadableCodeInput("k3f7 9t") // "K3F7-9T"
 */
export function sanitizeReadableCodeInput(
  raw: string | null | undefined,
  options: GenerateReadableCodeOptions = {},
): string {
  const shape = readReadableCodeShape(options);
  const characters = Array.from(String(raw ?? "").toUpperCase())
    .filter((character) => READABLE_CODE_ALPHABET.includes(character))
    .slice(0, shape.length)
    .join("");
  return groupCharacters(characters, shape);
}
