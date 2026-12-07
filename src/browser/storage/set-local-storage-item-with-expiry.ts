import type { StorageItemWithExpiry } from "./_shared.js";
import { setLocalStorageItem } from "./set-local-storage-item.js";

/**
 * Sets an item in localStorage with an expiry timestamp, `expiryMs` milliseconds from now.
 * Does nothing outside a browser.
 * Any script on the page can read web storage, so never store tokens or personal data in it.
 * @example setLocalStorageItemWithExpiry("dismissed-banner", true, 86_400_000) // hidden for a day
 */
export function setLocalStorageItemWithExpiry<T>(
  key: string,
  value: T,
  expiryMs: number,
): void {
  const item: StorageItemWithExpiry<T> = {
    value,
    expiry: Date.now() + expiryMs,
  };
  setLocalStorageItem(key, item);
}
