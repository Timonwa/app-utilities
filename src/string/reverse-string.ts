import { iterateStringGraphemes } from "./_shared.js";

/**
 * Reverses a string by user-perceived character, so emoji, flags and accented letters survive.
 *
 * Reversing code points would swap a flag's two halves (🇳🇬 becomes 🇬🇳), split a ZWJ
 * family emoji and move a combining accent onto the wrong letter. `null` and `undefined`
 * read as `""`.
 *
 * @example reverseString("hello") // "olleh"
 */
export function reverseString(value: string | null | undefined): string {
  return Array.from(iterateStringGraphemes(String(value ?? "")))
    .reverse()
    .join("");
}
