# `array`

[← All modules](README.md)

Search, sort, group, chunk and compare arrays, always returning a new array. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const upcoming = getArraySortedByKey(events, "startDate");
const visible = getArrayItemsBySearchTerm(upcoming, query, { fields: ["name", "venue"] });
const pages = getArrayChunks(visible, 20); // page-sized slices
```

## Functions

[`getArrayChunks`](#getarraychunks) · [`getArrayDifference`](#getarraydifference) · [`getArrayIntersection`](#getarrayintersection) · [`getArrayItemAtIndex`](#getarrayitematindex) · [`getArrayItemById`](#getarrayitembyid) · [`getArrayItemsByKeyValue`](#getarrayitemsbykeyvalue) · [`getArrayItemsBySearchTerm`](#getarrayitemsbysearchterm) · [`getArraySortedByKey`](#getarraysortedbykey) · [`getArrayUnion`](#getarrayunion) · [`getArrayWithoutDuplicates`](#getarraywithoutduplicates) · [`getFirstArrayItem`](#getfirstarrayitem) · [`getFlattenedArray`](#getflattenedarray) · [`getLastArrayItem`](#getlastarrayitem) · [`getShuffledArray`](#getshuffledarray) · [`groupArrayByConsecutiveKey`](#grouparraybyconsecutivekey) · [`hasArrayItem`](#hasarrayitem) · [`isArrayEmpty`](#isarrayempty) · [`rankByTiers`](#rankbytiers)

### `getArrayChunks`

Splits an array into chunks of at most `size` items, the last one holding the remainder.

A size that is zero, negative or not finite falls back to one chunk holding everything, rather than looping forever.

```ts
getArrayChunks<T>(array: readonly T[] | null | undefined, size: number): T[][]
```

Example:

```ts
getArrayChunks([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
```

### `getArrayDifference`

Returns the items of the first array that are not present in the second.

```ts
getArrayDifference<T>(array: readonly T[] | null | undefined, exclude: readonly T[] | null | undefined): T[]
```

Example:

```ts
getArrayDifference([1, 2, 3], [2, 4]); // [1, 3]
```

### `getArrayIntersection`

Values present in both arrays — completes the set trio with `getArrayDifference` and `getArrayUnion`. Identity comparison, deduplicated, first array's order.

```ts
getArrayIntersection<T>(first: readonly T[] | null | undefined, second: readonly T[] | null | undefined): T[]
```

Example:

```ts
getArrayIntersection([1, 2, 3], [2, 3, 4]); // [2, 3]
```

### `getArrayItemAtIndex`

Returns the item at the given index, supporting negative indexes, or undefined when out of range.

```ts
getArrayItemAtIndex<T>(array: readonly T[] | null | undefined, index: number): T | undefined
```

Example:

```ts
getArrayItemAtIndex([10, 20, 30], -1); // 30
```

### `getArrayItemById`

Finds the first item whose `id` matches, or undefined when none does.

```ts
getArrayItemById<T extends { id: string | number }>(array: readonly T[] | null | undefined, id: string | number): T | undefined
```

Example:

```ts
getArrayItemById([{ id: 1 }, { id: 2 }], 2); // { id: 2 }
```

### `getArrayItemsByKeyValue`

Returns every item whose own value at `key` strictly equals `value`.

A missing key reads as `undefined`, and only an item's own keys count, so `"constructor"` never matches through the prototype. Items that are not objects are skipped.

```ts
getArrayItemsByKeyValue<T extends object, K extends keyof T>(array: readonly T[] | null | undefined, options: GetArrayItemsByKeyValueOptions<T, K>): T[]
```

Its options, `GetArrayItemsByKeyValueOptions`:

| Option  | Type   | Description                                                                      |
| ------- | ------ | -------------------------------------------------------------------------------- |
| `key`   | `K`    | Only an item's own key counts, so "constructor" never matches via the prototype. |
| `value` | `T[K]` | Compared with ===, so objects match by reference; a missing key is undefined.    |

Example:

```ts
getArrayItemsByKeyValue([{ role: "admin" }, { role: "user" }], {
  key: "role",
  value: "admin",
}); // [{ role: "admin" }]
```

### `getArrayItemsBySearchTerm`

Case- and accent-insensitive "contains" across the given fields, so "curacao" finds "Curaçao".

Only an item's own string and number values are searched; other values never match. An empty search term returns every item, so a search box nobody has typed in shows the list.

```ts
getArrayItemsBySearchTerm<T extends object>(array: readonly T[] | null | undefined, searchTerm: string | null | undefined, options: GetArrayItemsBySearchTermOptions<T>): T[]
```

Its options, `GetArrayItemsBySearchTermOptions`:

| Option   | Type                   | Description                                                                      |
| -------- | ---------------------- | -------------------------------------------------------------------------------- |
| `fields` | `readonly (keyof T)[]` | Keys searched on each item; only own string, number and bigint values can match. |

Example:

```ts
getArrayItemsBySearchTerm([{ name: "Alice" }, { name: "Bob" }], "ALI", {
  fields: ["name"],
}); // [{ name: "Alice" }]
```

### `getArraySortedByKey`

Sorts a copy by one key: numbers and dates in order, everything else as text through a collator, so "item 10" follows "item 9".

`order` is `"asc"` (default) or `"desc"`; text sorts in `locale`, defaulting to the runtime's. Items with no own value at the key, or one that can't be ordered (`null`, `NaN`, an invalid Date, an object), go last in either order.

```ts
getArraySortedByKey<T extends object>(array: readonly T[] | null | undefined, key: keyof T, options: GetArraySortedByKeyOptions | null = {}): T[]
```

Its options, `GetArraySortedByKeyOptions`:

| Option   | Type                         | Description                                                                  |
| -------- | ---------------------------- | ---------------------------------------------------------------------------- |
| `order`  | `"asc" \| "desc"` (optional) | Defaults to "asc". Items with no sortable value go last in either order.     |
| `locale` | `string` (optional)          | Collation for text, such as "sv"; none or an invalid one uses the runtime's. |

Example:

```ts
getArraySortedByKey([{ age: 30 }, { age: 20 }], "age", { order: "desc" }); // [{ age: 30 }, { age: 20 }]
```

### `getArrayUnion`

Merges two arrays into one with duplicates removed, keeping first-seen order.

```ts
getArrayUnion<T>(first: readonly T[] | null | undefined, second: readonly T[] | null | undefined): T[]
```

Example:

```ts
getArrayUnion([1, 2], [2, 3]); // [1, 2, 3]
```

### `getArrayWithoutDuplicates`

Removes duplicate values, keeping the first occurrence of each.

```ts
getArrayWithoutDuplicates<T>(array: readonly T[] | null | undefined): T[]
```

Example:

```ts
getArrayWithoutDuplicates([1, 2, 2, 3]); // [1, 2, 3]
```

### `getFirstArrayItem`

Returns the first item of the array, or undefined when it is empty.

```ts
getFirstArrayItem<T>(array: readonly T[] | null | undefined): T | undefined
```

Example:

```ts
getFirstArrayItem([1, 2, 3]); // 1
```

### `getFlattenedArray`

Flattens an array of arrays by one level, dropping entries that are not arrays.

```ts
getFlattenedArray<T>(array: readonly (readonly T[] | null | undefined)[] | null | undefined): T[]
```

Example:

```ts
getFlattenedArray([
  [1, 2],
  [3, 4],
]); // [1, 2, 3, 4]
```

### `getLastArrayItem`

Returns the last item of the array, or undefined when it is empty.

```ts
getLastArrayItem<T>(array: readonly T[] | null | undefined): T | undefined
```

Example:

```ts
getLastArrayItem([1, 2, 3]); // 3
```

### `getShuffledArray`

Returns a shuffled copy (Fisher–Yates), leaving the input alone.

Uses `Math.random()`, so it is fine for presentation and NOT fine for anything security-relevant — a shuffled deck in a real game, a random token, a draw.

```ts
getShuffledArray<T>(array: readonly T[] | null | undefined): T[]
```

Example:

```ts
getShuffledArray([1, 2, 3, 4]); // e.g. [3, 1, 4, 2]
```

### `groupArrayByConsecutiveKey`

Groups runs of adjacent items that share a key, preserving order.

Non-adjacent runs stay separate: the point is to split a sorted list into visual sections, and merging them would misrepresent the order.

```ts
groupArrayByConsecutiveKey<T>(array: readonly T[] | null | undefined, getKey: (item: T) => string): Array<{ key: string; items: T[] }>
```

Example:

```ts
groupArrayByConsecutiveKey(["a", "a", "b", "a"], (letter) => letter); // [{ key: "a", items: ["a", "a"] }, { key: "b", items: ["b"] }, { key: "a", items: ["a"] }]
```

### `hasArrayItem`

Checks whether the array contains the given value.

```ts
hasArrayItem<T>(array: readonly T[] | null | undefined, value: T): boolean
```

Example:

```ts
hasArrayItem([1, 2, 3], 2); // true
```

### `isArrayEmpty`

Checks whether the array has no items.

```ts
isArrayEmpty<T>(array: readonly T[] | null | undefined): boolean
```

Example:

```ts
isArrayEmpty([]); // true
```

### `rankByTiers`

Builds a rank function from an ordered list of predicates: the index of the first one an item matches, or `tiers.length` for none.

Sort by the rank (`items.sort((a, b) => rank(a) - rank(b))`) to order items into bands — live, then upcoming, then ended — without a nested ternary.

```ts
rankByTiers<T>(tiers: readonly ((item: T) => boolean)[] | null | undefined): (item: T) => number
```

Example:

```ts
rankByTiers<number>([(n) => n > 10, (n) => n > 0])(5); // 1
```
