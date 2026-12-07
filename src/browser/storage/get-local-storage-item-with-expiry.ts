import type { StorageItemWithExpiry } from "./_shared.js";
import { getLocalStorageItem } from "./get-local-storage-item.js";
import { removeLocalStorageItem } from "./remove-local-storage-item.js";

/**
 * Gets an item from localStorage, returning undefined if expired. Expired entries are
 * evicted on access; outside a browser it returns undefined.
 * Any script on the page can read web storage, so never store tokens or personal data in it.
 * @example getLocalStorageItemWithExpiry<boolean>("dismissed-banner") // true, or undefined once expired
 */
export function getLocalStorageItemWithExpiry<T>(key: string): T | undefined {
  const item = getLocalStorageItem<StorageItemWithExpiry<T>>(key);

  if (!item) return undefined;

  if (Date.now() > item.expiry) {
    removeLocalStorageItem(key);
    return undefined;
  }

  return item.value;
}
