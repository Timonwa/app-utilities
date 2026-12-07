/**
 * Hides all but the trailing characters of a sensitive value.
 *
 * The mask matches the input's length. A value no longer than `visibleCharacters` is masked
 * in full, so a CVV or PIN never shows, and so is any value when `visibleCharacters` is not
 * a positive whole number. `null` and `undefined` read as `""`.
 *
 * @example maskString("4242424242424242") // "••••••••••••4242"
 */
export function maskString(
  value: string | null | undefined,
  visibleCharacters = 4,
): string {
  const text = String(value ?? "");
  const isVisibleCountUsable =
    Number.isSafeInteger(visibleCharacters) && visibleCharacters > 0;
  if (!isVisibleCountUsable || text.length <= visibleCharacters) {
    return "•".repeat(text.length);
  }
  return "•".repeat(text.length - visibleCharacters) + text.slice(-visibleCharacters);
}
