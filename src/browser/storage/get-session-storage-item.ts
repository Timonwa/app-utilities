import { getBrowserStorage } from "./_shared.js";

/**
 * Gets an item from sessionStorage with JSON parsing. Returns `defaultValue` when the
 * key is missing or unparseable, and outside a browser.
 * @example getSessionStorageItem<number>("checkout-step", 1) // 2
 */
export function getSessionStorageItem<T>(key: string, defaultValue?: T): T | undefined {
  const storage = getBrowserStorage("session");
  if (!storage) return defaultValue;
  try {
    const item = storage.getItem(key);
    if (item === null) return defaultValue;
    return JSON.parse(item) as T;
  } catch (error: unknown) {
    console.error(`Error getting sessionStorage key "${key}":`, error);
    return defaultValue;
  }
}
