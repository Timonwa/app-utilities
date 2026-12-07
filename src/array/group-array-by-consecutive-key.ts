import { toArrayView } from "./_shared.js";

/**
 * Groups runs of adjacent items that share a key, preserving order.
 *
 * Non-adjacent runs stay separate: the point is to split a sorted list into visual sections,
 * and merging them would misrepresent the order.
 *
 * @example groupArrayByConsecutiveKey(["a", "a", "b", "a"], (letter) => letter) // [{ key: "a", items: ["a", "a"] }, { key: "b", items: ["b"] }, { key: "a", items: ["a"] }]
 */
export function groupArrayByConsecutiveKey<T>(
  array: readonly T[] | null | undefined,
  getKey: (item: T) => string,
): Array<{ key: string; items: T[] }> {
  const groups: Array<{ key: string; items: T[] }> = [];

  for (const item of toArrayView(array)) {
    const key = getKey(item);
    const last = groups[groups.length - 1];

    if (last && last.key === key) last.items.push(item);
    else groups.push({ key, items: [item] });
  }
  return groups;
}
