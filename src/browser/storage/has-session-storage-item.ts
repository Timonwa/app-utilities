import { hasStorageItem } from "./_shared.js";

/**
 * Checks whether a key exists in sessionStorage; `false` for a `null` key, outside a browser and where
 * the browser blocks storage.
 *
 * @example hasSessionStorageItem("checkout-step") // true once it has been set
 */
export function hasSessionStorageItem(key: string | null | undefined): boolean {
  return hasStorageItem("session", key);
}
