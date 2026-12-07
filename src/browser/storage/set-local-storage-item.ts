import { getBrowserStorage } from "./_shared.js";

/**
 * Sets an item in localStorage with JSON serialization. Does nothing outside a browser.
 * Any script on the page can read web storage, so never store tokens or personal data in it.
 * @example setLocalStorageItem("theme", "dark")
 */
export function setLocalStorageItem<T>(key: string, value: T): void {
  const storage = getBrowserStorage("local");
  if (!storage) return;
  try {
    const serialized = JSON.stringify(value);
    storage.setItem(key, serialized);
  } catch (error: unknown) {
    console.error(`Error setting localStorage key "${key}":`, error);
  }
}
