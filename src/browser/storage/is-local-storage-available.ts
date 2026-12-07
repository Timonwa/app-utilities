import { getBrowserStorage } from "./_shared.js";

/**
 * Checks whether localStorage is available in the current environment; `false` outside
 * a browser and where the browser blocks it.
 * @example isLocalStorageAvailable() // false during server rendering
 */
export function isLocalStorageAvailable(): boolean {
  const storage = getBrowserStorage("local");
  if (!storage) return false;
  try {
    const testKey = "__storage_test__";
    storage.setItem(testKey, testKey);
    storage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}
