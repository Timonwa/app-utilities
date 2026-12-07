/**
 * Reads text from the clipboard, resolving `null` when the API is missing, permission is denied
 * or it runs outside a browser. Most browsers prompt for permission, so call it from a user gesture.
 *
 * @example const pasted = await readTextFromClipboard(); // "K3F7-9TXM", or null when denied
 */
export async function readTextFromClipboard(): Promise<string | null> {
  if (typeof navigator === "undefined" || !navigator.clipboard) return null;

  try {
    return await navigator.clipboard.readText();
  } catch {
    return null;
  }
}
