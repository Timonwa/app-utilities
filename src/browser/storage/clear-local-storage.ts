import { getBrowserStorage } from "./_shared.js";

/**
 * Clears all items from localStorage. Does nothing outside a browser.
 * @example clearLocalStorage()
 */
export function clearLocalStorage(): void {
  const storage = getBrowserStorage("local");
  if (!storage) return;
  try {
    storage.clear();
  } catch (error: unknown) {
    console.error("Error clearing localStorage:", error);
  }
}
