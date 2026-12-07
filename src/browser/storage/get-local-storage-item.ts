import { getBrowserStorage } from "./_shared.js";

/**
 * Gets an item from localStorage with JSON parsing. Returns `defaultValue` when the key
 * is missing or unparseable, and outside a browser.
 * @example getLocalStorageItem<string>("theme", "light") // "dark"
 */
export function getLocalStorageItem<T>(key: string, defaultValue?: T): T | undefined {
  const storage = getBrowserStorage("local");
  if (!storage) return defaultValue;
  try {
    const item = storage.getItem(key);
    if (item === null) return defaultValue;
    return JSON.parse(item) as T;
  } catch (error: unknown) {
    console.error(`Error getting localStorage key "${key}":`, error);
    return defaultValue;
  }
}
