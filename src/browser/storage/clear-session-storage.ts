import { getBrowserStorage } from "./_shared.js";

/**
 * Removes every item from sessionStorage. Does nothing outside a browser or where the browser blocks
 * storage.
 *
 * @example clearSessionStorage() // getSessionStorageKeys() is now []
 */
export function clearSessionStorage(): void {
  const storage = getBrowserStorage("session");
  if (!storage) return;
  try {
    storage.clear();
  } catch {
    // Blocked storage leaves nothing to remove; the call stays a no-op.
  }
}
