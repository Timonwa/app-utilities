import { getBrowserStorage } from "./_shared.js";

/**
 * Approximate sessionStorage footprint in bytes (UTF-16 uses 2 bytes per character), or
 * `0` outside a browser.
 * @example getSessionStorageSize() // 1024
 */
export function getSessionStorageSize(): number {
  const storage = getBrowserStorage("session");
  if (!storage) return 0;
  try {
    let totalSize = 0;
    for (const key of Object.keys(storage)) {
      const value = storage.getItem(key);
      if (value) totalSize += key.length + value.length;
    }
    return totalSize * 2;
  } catch {
    return 0;
  }
}
