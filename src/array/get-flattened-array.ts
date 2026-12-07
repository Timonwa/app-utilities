import { toArrayView } from "./_shared.js";

/**
 * Flattens an array of arrays by one level, dropping entries that are not arrays.
 *
 * @example getFlattenedArray([[1, 2], [3, 4]]) // [1, 2, 3, 4]
 */
export function getFlattenedArray<T>(
  array: readonly (readonly T[] | null | undefined)[] | null | undefined,
): T[] {
  return toArrayView(array).flatMap((item) => (Array.isArray(item) ? item : []));
}
