import { getBrowserStorage } from "./_shared.js";

/**
 * Gets all keys from sessionStorage, or `[]` outside a browser.
 * @example getSessionStorageKeys() // ["checkout-step"]
 */
export function getSessionStorageKeys(): string[] {
  const storage = getBrowserStorage("session");
  if (!storage) return [];
  try {
    return Object.keys(storage);
  } catch {
    return [];
  }
}
