import { getBrowserStorage } from "./_shared.js";

/**
 * Gets all keys from localStorage, or `[]` outside a browser.
 * @example getLocalStorageKeys() // ["theme", "dismissed-banner"]
 */
export function getLocalStorageKeys(): string[] {
  const storage = getBrowserStorage("local");
  if (!storage) return [];
  try {
    return Object.keys(storage);
  } catch {
    return [];
  }
}
