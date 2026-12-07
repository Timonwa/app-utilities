// Enough for every locale an app serves; a cap stops locales read from requests piling up.
const MAX_CACHED_COLLATORS = 20;

// Built on first use, not at import, so importing the module has no side effects.
let collatorsByLocale: Map<string, Intl.Collator> | undefined;

/** A reused collator per locale — `localeCompare` builds one on every call, and a comparator
 *  calls it O(n log n) times. An invalid locale falls back to the runtime's. */
export function getSortCollator(locale: string | undefined): Intl.Collator {
  collatorsByLocale ??= new Map();
  const cacheKey = locale ?? "";
  const cached = collatorsByLocale.get(cacheKey);
  if (cached) return cached;

  // `numeric: true` means "item 10" sorts after "item 9", not before it.
  const options: Intl.CollatorOptions = { numeric: true, sensitivity: "base" };
  let collator: Intl.Collator;
  try {
    collator = new Intl.Collator(locale, options);
  } catch {
    collator = new Intl.Collator(undefined, options);
  }
  if (collatorsByLocale.size >= MAX_CACHED_COLLATORS) collatorsByLocale.clear();
  collatorsByLocale.set(cacheKey, collator);
  return collator;
}

/** Copies, so callers can sort or shuffle the result without touching the original. */
export function toArrayCopy<T>(value: readonly T[] | null | undefined): T[] {
  return Array.isArray(value) ? [...value] : [];
}

/** Read-only view — no copy, because nothing downstream mutates it. */
export function toArrayView<T>(value: readonly T[] | null | undefined): readonly T[] {
  return Array.isArray(value) ? value : [];
}

export type SortableValue = string | number | bigint | boolean | Date;

/**
 * An item's own value at `key` when it can be ordered, else `undefined`: a missing key, a
 * prototype key such as "constructor", `null`, `NaN`, an invalid Date or an object.
 */
export function readSortableValue(
  item: unknown,
  key: PropertyKey,
): SortableValue | undefined {
  if (typeof item !== "object" || item === null || !Object.hasOwn(item, key))
    return undefined;
  const value: unknown = Reflect.get(item, key);
  switch (typeof value) {
    case "string":
    case "bigint":
    case "boolean":
      return value;
    case "number":
      return Number.isNaN(value) ? undefined : value;
    default:
      return value instanceof Date && !Number.isNaN(value.getTime()) ? value : undefined;
  }
}

/**
 * An item's own string or number value at `key`, as text to search, else `undefined` — so
 * an object never matches as "[object Object]" and a prototype key never matches at all.
 */
export function readSearchableText(item: unknown, key: PropertyKey): string | undefined {
  if (typeof item !== "object" || item === null || !Object.hasOwn(item, key))
    return undefined;
  const value: unknown = Reflect.get(item, key);
  return typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "bigint"
    ? String(value)
    : undefined;
}

export function compareSortableValues(
  a: SortableValue,
  b: SortableValue,
  collator: Intl.Collator,
): number {
  if (a === b) return 0;
  const isANumeric = typeof a === "number" || typeof a === "bigint";
  const isBNumeric = typeof b === "number" || typeof b === "bigint";
  if (isANumeric && isBNumeric) return a < b ? -1 : a > b ? 1 : 0;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return collator.compare(String(a), String(b));
}
