import { getBrowserStorage } from "./_shared.js";

/**
 * Checks whether sessionStorage is available in the current environment; `false`
 * outside a browser and where the browser blocks it.
 * @example isSessionStorageAvailable() // false during server rendering
 */
export function isSessionStorageAvailable(): boolean {
  const storage = getBrowserStorage("session");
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
