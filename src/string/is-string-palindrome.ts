import { foldStringForComparison } from "./_shared.js";

/**
 * Whether a string reads the same both ways, ignoring case, accents and anything that is
 * not a letter or digit in any script — so "A man, a plan, a canal: Panama" qualifies.
 *
 * `null` and `undefined` read as `""`, which is a palindrome.
 *
 * @example isStringPalindrome("racecar") // true
 * @example isStringPalindrome("hello") // false
 */
export function isStringPalindrome(value: string | null | undefined): boolean {
  const codePoints = [...foldStringForComparison(value).replace(/[^\p{L}\p{N}]/gu, "")];
  return codePoints.join("") === codePoints.reverse().join("");
}
