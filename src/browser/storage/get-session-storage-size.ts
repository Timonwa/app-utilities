import { getBrowserStorageSize } from "./_shared.js";

/**
 * Estimates the bytes sessionStorage holds, counting two per UTF-16 character of every key and value
 * (empty values included); `0` outside a browser and where the browser blocks storage.
 *
 * @example getSessionStorageSize() // 28 when it holds only setSessionStorageItem("checkout-step", 2)
 */
export function getSessionStorageSize(): number {
  return getBrowserStorageSize("session");
}
