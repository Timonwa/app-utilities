import { getBrowserStorage } from "./_shared.js";

/**
 * Checks whether a key exists in localStorage; `false` outside a browser.
 * @example hasLocalStorageItem("dismissed-banner") // true
 */
export function hasLocalStorageItem(key: string): boolean {
  const storage = getBrowserStorage("local");
  if (!storage) return false;
  try {
    return storage.getItem(key) !== null;
  } catch {
    return false;
  }
}
