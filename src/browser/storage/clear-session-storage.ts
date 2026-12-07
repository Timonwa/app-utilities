import { getBrowserStorage } from "./_shared.js";

/**
 * Clears all items from sessionStorage. Does nothing outside a browser.
 * @example clearSessionStorage()
 */
export function clearSessionStorage(): void {
  const storage = getBrowserStorage("session");
  if (!storage) return;
  try {
    storage.clear();
  } catch (error: unknown) {
    console.error("Error clearing sessionStorage:", error);
  }
}
