import { toArrayView } from "./_shared.js";

/**
 * Builds a rank function from an ordered list of predicates: the index of the first one an item matches, or `tiers.length` for none.
 *
 * Sort by the rank (`items.sort((a, b) => rank(a) - rank(b))`) to order items into bands —
 * live, then upcoming, then ended — without a nested ternary.
 *
 * @example rankByTiers<number>([(n) => n > 10, (n) => n > 0])(5) // 1
 */
export function rankByTiers<T>(
  tiers: readonly ((item: T) => boolean)[] | null | undefined,
): (item: T) => number {
  const predicates = toArrayView(tiers);
  return (item) => {
    const index = predicates.findIndex((matches) => matches(item));
    return index === -1 ? predicates.length : index;
  };
}
