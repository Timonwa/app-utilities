/**
 * Copies text to the clipboard, resolving `true` on success and `false` if unsupported,
 * denied, or not in a browser. `null` and `undefined` copy an empty string.
 *
 * @example const copied = await copyTextToClipboard("K3F7-9TXM"); // true
 */
export async function copyTextToClipboard(
  text: string | null | undefined,
): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard) return false;

  try {
    await navigator.clipboard.writeText(text ?? "");
    return true;
  } catch {
    return false;
  }
}
