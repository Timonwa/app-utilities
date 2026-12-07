import { getBrowserStorage } from "./_shared.js";

/**
 * Removes every item from localStorage. Does nothing outside a browser or where the browser blocks
 * storage.
 *
 * @example clearLocalStorage() // getLocalStorageKeys() is now []
 */
export function clearLocalStorage(): void {
  const storage = getBrowserStorage("local");
  if (!storage) return;
  try {
    storage.clear();
  } catch {
    // Blocked storage leaves nothing to remove; the call stays a no-op.
  }
}
