import { iterateStringGraphemes } from "./_shared.js";

export interface MaskStringOptions {
  /** Repeated once per hidden character. Defaults to "•"; `null` reads as the default. */
  maskCharacter?: string | null;
}

/**
 * Hides all but the trailing characters of a sensitive value, one `maskCharacter` (default "•") per hidden character.
 *
 * Counts user-perceived characters, so an emoji or accented letter is hidden or shown whole
 * (code points where `Intl.Segmenter` is missing). A value no longer than `visibleCharacters`
 * is masked in full, as is any value when it is not a positive whole number. Bullets read
 * badly aloud: give screen readers a label such as "card ending in 4242".
 *
 * @example maskString("4242424242424242") // "••••••••••••4242"
 * @example maskString("4242424242424242", 4, { maskCharacter: "*" }) // "************4242"
 */
export function maskString(
  value: string | null | undefined,
  visibleCharacters = 4,
  options: MaskStringOptions | null = {},
): string {
  const maskCharacter = options?.maskCharacter ?? "•";
  const graphemes = Array.from(iterateStringGraphemes(String(value ?? "")));
  const isVisibleCountUsable =
    Number.isSafeInteger(visibleCharacters) && visibleCharacters > 0;
  if (!isVisibleCountUsable || graphemes.length <= visibleCharacters) {
    return maskCharacter.repeat(graphemes.length);
  }
  return (
    maskCharacter.repeat(graphemes.length - visibleCharacters) +
    graphemes.slice(-visibleCharacters).join("")
  );
}
