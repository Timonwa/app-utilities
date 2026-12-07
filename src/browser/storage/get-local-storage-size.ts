import { getBrowserStorage } from "./_shared.js";

/**
 * Gets the approximate size of localStorage in bytes (UTF-16 estimate), or `0` outside
 * a browser.
 * @example getLocalStorageSize() // 1024
 */
export function getLocalStorageSize(): number {
  const storage = getBrowserStorage("local");
  if (!storage) return 0;
  try {
    let totalSize = 0;
    for (const key in storage) {
      if (Object.hasOwn(storage, key)) {
        const value = storage.getItem(key);
        if (value) {
          totalSize += key.length + value.length;
        }
      }
    }
    return totalSize * 2;
  } catch {
    return 0;
  }
}
