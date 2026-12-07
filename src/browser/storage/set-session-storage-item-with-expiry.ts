import type { StorageItemWithExpiry } from "./_shared.js";
import { setSessionStorageItem } from "./set-session-storage-item.js";

/**
 * Sets an item in sessionStorage with an expiry timestamp, `expiryMs` milliseconds from now.
 * Does nothing outside a browser.
 * Any script on the page can read web storage, so never store tokens or personal data in it.
 * @example setSessionStorageItemWithExpiry("draft-title", "Weekly update", 1_800_000)
 */
export function setSessionStorageItemWithExpiry<T>(
  key: string,
  value: T,
  expiryMs: number,
): void {
  const item: StorageItemWithExpiry<T> = { value, expiry: Date.now() + expiryMs };
  setSessionStorageItem(key, item);
}
