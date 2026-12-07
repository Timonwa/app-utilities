import { getBrowserStorage } from "./_shared.js";

/**
 * Removes an item from localStorage. Does nothing outside a browser.
 * @example removeLocalStorageItem("dismissed-banner")
 */
export function removeLocalStorageItem(key: string): void {
  const storage = getBrowserStorage("local");
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch (error: unknown) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
}
