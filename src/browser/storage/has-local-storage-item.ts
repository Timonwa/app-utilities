import { hasStorageItem } from "./_shared.js";

/**
 * Checks whether a key exists in localStorage; `false` for a `null` key, outside a browser and where
 * the browser blocks storage.
 *
 * @example hasLocalStorageItem("dismissed-banner") // true once it has been set
 */
export function hasLocalStorageItem(key: string | null | undefined): boolean {
  return hasStorageItem("local", key);
}
