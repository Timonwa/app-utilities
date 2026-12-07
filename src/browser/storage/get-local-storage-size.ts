import { getBrowserStorageSize } from "./_shared.js";

/**
 * Estimates the bytes localStorage holds, counting two per UTF-16 character of every key and value
 * (empty values included); `0` outside a browser and where the browser blocks storage.
 *
 * @example getLocalStorageSize() // 22 when it holds only setLocalStorageItem("theme", "dark")
 */
export function getLocalStorageSize(): number {
  return getBrowserStorageSize("local");
}
