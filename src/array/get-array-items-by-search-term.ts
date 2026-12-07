import { foldStringForComparison } from "../string/_shared.js";
import { readSearchableText, toArrayView } from "./_shared.js";

export interface GetArrayItemsBySearchTermOptions<T> {
  /** Keys searched on each item; only own string, number and bigint values can match. */
  fields: readonly (keyof T)[];
}

/**
 * Case- and accent-insensitive "contains" across the given fields, so "curacao" finds "Curaçao".
 *
 * Only an item's own string and number values are searched; other values never match. An
 * empty search term returns every item, so a search box nobody has typed in shows the list.
 *
 * @example getArrayItemsBySearchTerm([{ name: "Alice" }, { name: "Bob" }], "ALI", { fields: ["name"] }) // [{ name: "Alice" }]
 */
export function getArrayItemsBySearchTerm<T extends object>(
  array: readonly T[] | null | undefined,
  searchTerm: string | null | undefined,
  options: GetArrayItemsBySearchTermOptions<T>,
): T[] {
  const source = toArrayView(array);
  if (source.length === 0) return [];

  const term = foldStringForComparison(String(searchTerm ?? "").trim());
  if (!term) return [...source];

  const fields = toArrayView(options?.fields);
  return source.filter((item) =>
    fields.some((field) => {
      const text = readSearchableText(item, field);
      return text !== undefined && foldStringForComparison(text).includes(term);
    }),
  );
}
