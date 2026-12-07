# `csv`

[← All modules](README.md)

Build and parse CSV text per RFC 4180, with cells that would run as spreadsheet formulas neutralized. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const csv = buildCsvFromRows([["name", "email"], ...users.map((u) => [u.name, u.email])]); // formula cells neutralized
const rows = parseCsvToRows(upload); // string[][] | null when malformed
```

## Functions

[`buildCsvFromRows`](#buildcsvfromrows) · [`parseCsvToRows`](#parsecsvtorows)

### `buildCsvFromRows`

A CSV document from rows of cells, quoted per RFC 4180, with CRLF line endings unless `lineEnding` says otherwise. Empty for `null`/`undefined`, ISO strings for dates. A cell with a `;` or tab is quoted too, so a spreadsheet set to split on those keeps it whole, and text starting `= + -

```ts
buildCsvFromRows(rows: ReadonlyArray<ReadonlyArray<CsvCell> | null | undefined> | null | undefined, options: BuildCsvFromRowsOptions = {}): string
```

Its options, `BuildCsvFromRowsOptions`:

| Option           | Type                        |
| ---------------- | --------------------------- |
| `delimiter`      | `string` (optional)         |
| `lineEnding`     | `"\r\n" \| "\n"` (optional) |
| `escapeFormulas` | `boolean` (optional)        |
| `byteOrderMark`  | `boolean` (optional)        |

Example:

```ts
buildCsvFromRows([
  ["name", "note"],
  ["Ada", 'said "hi"; left'],
]); // 'name,note\r\nAda,"said ""hi""; left"'
```

### `parseCsvToRows`

Rows of string cells from CSV text, per RFC 4180: quoted fields may hold delimiters, line breaks and doubled quotes; any line ending works; a byte-order mark is dropped. Malformed input (an unclosed quote, a stray quote, text after a closing quote) returns `null` rather than a guess. One linear pass, so large files are safe. Throws a TypeError for an unsafe delimiter.

```ts
parseCsvToRows(text: string | null | undefined, options: ParseCsvToRowsOptions = {}): string[][] | null
```

Its options, `ParseCsvToRowsOptions`:

| Option      | Type                |
| ----------- | ------------------- |
| `delimiter` | `string` (optional) |

Example:

```ts
parseCsvToRows('name,note\r\nAda,"said ""hi"", left"'); // [["name", "note"], ["Ada", 'said "hi", left']]
```

## Types

### `CsvCell`

```ts
type CsvCell = string | number | boolean | bigint | Date | null | undefined;
```
