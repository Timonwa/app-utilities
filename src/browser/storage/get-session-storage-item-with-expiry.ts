import type { StorageItemWithExpiry } from "./_shared.js";
import { getSessionStorageItem } from "./get-session-storage-item.js";
import { removeSessionStorageItem } from "./remove-session-storage-item.js";

/**
 * Gets an item from sessionStorage, returning undefined if expired. Expired entries are
 * evicted on access; outside a browser it returns undefined.
 * Any script on the page can read web storage, so never store tokens or personal data in it.
 * @example getSessionStorageItemWithExpiry<string>("draft-title") // "Weekly update", or undefined once expired
 */
export function getSessionStorageItemWithExpiry<T>(key: string): T | undefined {
  const item = getSessionStorageItem<StorageItemWithExpiry<T>>(key);
  if (!item) return undefined;
  if (Date.now() > item.expiry) {
    removeSessionStorageItem(key);
    return undefined;
  }
  return item.value;
}
