import { getBrowserStorage } from "./_shared.js";

/**
 * Checks whether a key exists in sessionStorage; `false` outside a browser.
 * @example hasSessionStorageItem("checkout-step") // true
 */
export function hasSessionStorageItem(key: string): boolean {
  const storage = getBrowserStorage("session");
  if (!storage) return false;
  try {
    return storage.getItem(key) !== null;
  } catch {
    return false;
  }
}
