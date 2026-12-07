import { toArrayView } from "./_shared.js";
import { getArrayWithoutDuplicates } from "./get-array-without-duplicates.js";

/**
 * Merges two arrays into one with duplicates removed, keeping first-seen order.
 *
 * @example getArrayUnion([1, 2], [2, 3]) // [1, 2, 3]
 */
export function getArrayUnion<T>(
  first: readonly T[] | null | undefined,
  second: readonly T[] | null | undefined,
): T[] {
  return getArrayWithoutDuplicates([...toArrayView(first), ...toArrayView(second)]);
}
