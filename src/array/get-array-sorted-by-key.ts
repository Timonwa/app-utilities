import {
  compareSortableValues,
  getSortCollator,
  readSortableValue,
  toArrayCopy,
} from "./_shared.js";

export interface GetArraySortedByKeyOptions {
  /** Defaults to "asc". Items with no sortable value go last in either order. */
  order?: "asc" | "desc";
  /** Collation for text, such as "sv"; none or an invalid one uses the runtime's. */
  locale?: string;
}

/**
 * Sorts a copy by one key: numbers and dates in order, everything else as text through a collator, so "item 10" follows "item 9".
 *
 * `order` is `"asc"` (default) or `"desc"`; text sorts in `locale`, defaulting to the
 * runtime's. Items with no own value at the key, or one that can't be ordered (`null`, `NaN`,
 * an invalid Date, an object), go last in either order.
 *
 * @example getArraySortedByKey([{ age: 30 }, { age: 20 }], "age", { order: "desc" }) // [{ age: 30 }, { age: 20 }]
 */
export function getArraySortedByKey<T extends object>(
  array: readonly T[] | null | undefined,
  key: keyof T,
  options: GetArraySortedByKeyOptions | null = {},
): T[] {
  const sorted = toArrayCopy(array);
  if (sorted.length < 2 || key == null) return sorted;

  const isDescending = options?.order === "desc";
  const collator = getSortCollator(options?.locale);
  return sorted.sort((a, b) => {
    const valueA = readSortableValue(a, key);
    const valueB = readSortableValue(b, key);
    // Settled before the order flips, so these stay at the end in both directions.
    if (valueA === undefined || valueB === undefined) {
      return Number(valueA === undefined) - Number(valueB === undefined);
    }
    const comparison = compareSortableValues(valueA, valueB, collator);
    return isDescending ? -comparison : comparison;
  });
}
