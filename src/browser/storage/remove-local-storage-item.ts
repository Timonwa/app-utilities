import { removeStorageItem } from "./_shared.js";

/**
 * Removes an item from localStorage. Does nothing for a `null` key, outside a browser or where the
 * browser blocks storage.
 *
 * @example removeLocalStorageItem("dismissed-banner") // hasLocalStorageItem("dismissed-banner") is now false
 */
export function removeLocalStorageItem(key: string | null | undefined): void {
  removeStorageItem("local", key);
}
