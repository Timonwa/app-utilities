import { getBrowserStorage } from "./_shared.js";

/**
 * Removes an item from sessionStorage. Does nothing outside a browser.
 * @example removeSessionStorageItem("checkout-step")
 */
export function removeSessionStorageItem(key: string): void {
  const storage = getBrowserStorage("session");
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch (error: unknown) {
    console.error(`Error removing sessionStorage key "${key}":`, error);
  }
}
