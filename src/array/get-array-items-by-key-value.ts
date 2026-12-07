import { toArrayView } from "./_shared.js";

export interface GetArrayItemsByKeyValueOptions<T, K extends keyof T> {
  /** Only an item's own key counts, so "constructor" never matches via the prototype. */
  key: K;
  /** Compared with ===, so objects match by reference; a missing key is undefined. */
  value: T[K];
}

/**
 * Returns every item whose own value at `key` strictly equals `value`.
 *
 * A missing key reads as `undefined`, and only an item's own keys count, so `"constructor"`
 * never matches through the prototype. Items that are not objects are skipped.
 *
 * @example getArrayItemsByKeyValue([{ role: "admin" }, { role: "user" }], { key: "role", value: "admin" }) // [{ role: "admin" }]
 */
export function getArrayItemsByKeyValue<T extends object, K extends keyof T>(
  array: readonly T[] | null | undefined,
  options: GetArrayItemsByKeyValueOptions<T, K>,
): T[] {
  const source = toArrayView(array);
  const key = options?.key;
  if (source.length === 0 || key == null) return [];

  return source.filter((item) => {
    if (typeof item !== "object" || item === null) return false;
    const itemValue = Object.hasOwn(item, key) ? item[key] : undefined;
    return itemValue === options.value;
  });
}
