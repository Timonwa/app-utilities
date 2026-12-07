import { removeStorageItem } from "./_shared.js";

/**
 * Removes an item from sessionStorage. Does nothing for a `null` key, outside a browser or where the
 * browser blocks storage.
 *
 * @example removeSessionStorageItem("checkout-step") // hasSessionStorageItem("checkout-step") is now false
 */
export function removeSessionStorageItem(key: string | null | undefined): void {
  removeStorageItem("session", key);
}
