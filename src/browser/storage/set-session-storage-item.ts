import { getBrowserStorage } from "./_shared.js";

/**
 * Sets an item in sessionStorage with JSON serialization. Does nothing outside a browser.
 * Any script on the page can read web storage, so never store tokens or personal data in it.
 * @example setSessionStorageItem("checkout-step", 2)
 */
export function setSessionStorageItem<T>(key: string, value: T): void {
  const storage = getBrowserStorage("session");
  if (!storage) return;
  try {
    const serialized = JSON.stringify(value);
    storage.setItem(key, serialized);
  } catch (error: unknown) {
    console.error(`Error setting sessionStorage key "${key}":`, error);
  }
}
