# `number`

[← All modules](README.md)

Format, parse, round and clamp numbers, with locale-aware grouping, percentages and ordinals. Import from `@timonwa/app-utilities`.

A typical use:

```ts
formatCompactNumber(followers, { locale: "en-US" }); // "1.5M"
const price = parseStringToNumber(input); // null for "", never 0
```

## Functions

[`calculateNumberFromPercentage`](#calculatenumberfrompercentage) · [`calculateNumberPercentage`](#calculatenumberpercentage) · [`clampNumber`](#clampnumber) · [`formatCompactNumber`](#formatcompactnumber) · [`formatDecimalInputWithGrouping`](#formatdecimalinputwithgrouping) · [`formatNumberAsOrdinal`](#formatnumberasordinal) · [`formatNumberAsPercent`](#formatnumberaspercent) · [`formatNumberToDecimal`](#formatnumbertodecimal) · [`formatNumberWithGrouping`](#formatnumberwithgrouping) · [`formatNumberWithLocale`](#formatnumberwithlocale) · [`isNumber`](#isnumber) · [`isNumberEven`](#isnumbereven) · [`isNumberInRange`](#isnumberinrange) · [`isNumberInteger`](#isnumberinteger) · [`isNumberNegative`](#isnumbernegative) · [`isNumberOdd`](#isnumberodd) · [`isNumberPositive`](#isnumberpositive) · [`mapNumberToRange`](#mapnumbertorange) · [`parseStringToNumber`](#parsestringtonumber) · [`roundNumberToDecimal`](#roundnumbertodecimal) · [`roundNumberToNearest`](#roundnumbertonearest) · [`sanitizeDecimalInput`](#sanitizedecimalinput) · [`stripNumberLeadingZeros`](#stripnumberleadingzeros)

### `calculateNumberFromPercentage`

Returns the given percentage of a total, multiplying before dividing so whole results stay whole (`7` per cent of `100` is `7`, not `7.000000000000001`). Unrounded and unclamped: over 100 or below 0 is applied as given.

```ts
calculateNumberFromPercentage(percentage: number, total: number): number
```

Example:

```ts
calculateNumberFromPercentage(25, 80); // 20
```

### `calculateNumberPercentage`

Returns what percentage a value is of a total, rounded half away from zero to 2 decimals by default. A zero total gives 0 rather than dividing by it, so an empty progress bar reads 0%; a non-finite input or `decimals` gives `NaN`.

```ts
calculateNumberPercentage(value: number, total: number, options?: CalculateNumberPercentageOptions | null): number
```

Its options, `CalculateNumberPercentageOptions`:

| Option     | Type                |
| ---------- | ------------------- |
| `decimals` | `number` (optional) |

Example:

```ts
calculateNumberPercentage(1, 3, { decimals: 1 }); // 33.3
```

### `clampNumber`

Clamps a number into an inclusive range. A missing bound leaves that side open, and inverted bounds are swapped, since `{ min: 10, max: 0 }` names the same range. `NaN` as the value or a bound gives `NaN`.

```ts
clampNumber(value: number, options?: ClampNumberOptions | null): number
```

Its options, `ClampNumberOptions`:

| Option | Type                        |
| ------ | --------------------------- |
| `min`  | `number \| null` (optional) |
| `max`  | `number \| null` (optional) |

Example:

```ts
clampNumber(15, { min: 0, max: 10 }); // 10
```

### `formatCompactNumber`

Compact notation for dashboards — "1.5M", "82K" — via Intl, so it localizes ("150万" under ja-JP) instead of hand-picking English suffixes. `compactDisplay: "long"` spells the scale out ("1.5 million") for an `aria-label`; the default is "short". The locale defaults to the runtime's (pass one for server rendering), and an invalid one falls back to it. Returns `""` for a missing or non-finite value.

```ts
formatCompactNumber(value: number | null | undefined, options?: FormatCompactNumberOptions | null): string
```

Its options, `FormatCompactNumberOptions`:

| Option           | Type                           |
| ---------------- | ------------------------------ |
| `locale`         | `string` (optional)            |
| `compactDisplay` | `"short" \| "long"` (optional) |

Example:

```ts
formatCompactNumber(1_500_000, { locale: "en-US" }); // "1.5M"
```

### `formatDecimalInputWithGrouping`

Groups a decimal-input string with the locale's group and decimal marks and grouping sizes (en-IN gives "12,34,567"), keeping a trailing or bare leading decimal mark so a field stays usable mid-typing. `locale` defaults to "en-US"; "." also reads as the decimal mark where it isn't the group mark. Groups the digits as text, so long values never round. Returns `""` for input without digits or with anything else but a "-".

```ts
formatDecimalInputWithGrouping(raw: string | number | null | undefined, options?: FormatDecimalInputWithGroupingOptions | null): string
```

Its options, `FormatDecimalInputWithGroupingOptions`:

| Option   | Type                |
| -------- | ------------------- |
| `locale` | `string` (optional) |

Example:

```ts
formatDecimalInputWithGrouping("1234567,8", { locale: "de-DE" }); // "1.234.567,8"
```

### `formatNumberAsOrdinal`

Formats an integer as an ordinal, picking the suffix by the locale's ordinal plural category (`Intl.PluralRules`) from `suffixes`, which default to English ("st", "nd", "rd", "th") and fall back to `other`. `locale` defaults to "en-US"; a non-English one without `suffixes` gives the bare number, never English suffixes. Without `Intl.PluralRules` the English rule picks the category. `""` for anything but an integer.

```ts
formatNumberAsOrdinal(value: number | null | undefined, options?: FormatNumberAsOrdinalOptions | null): string
```

Its options, `FormatNumberAsOrdinalOptions`:

| Option     | Type                                                          |
| ---------- | ------------------------------------------------------------- |
| `locale`   | `string` (optional)                                           |
| `suffixes` | `Partial<Record<OrdinalCategory, string>> \| null` (optional) |

Example:

```ts
formatNumberAsOrdinal(22); // "22nd"
```

### `formatNumberAsPercent`

Formats a 0–1 number as an ungrouped percentage string, to one decimal place by default, rounding half away from zero (`0.01005` to 2 places is `"1.01%"`), never as `"-0.0%"`. `locale` defaults to "en-US" (`"de"` gives `"12,3 %"`); an invalid one falls back to the runtime's. Returns `""` for a missing or non-finite value, and clamps `decimals` to 0–100 instead of throwing.

```ts
formatNumberAsPercent(value: number | null | undefined, decimals: number = 1, options?: FormatNumberAsPercentOptions | null): string
```

Its options, `FormatNumberAsPercentOptions`:

| Option   | Type                |
| -------- | ------------------- |
| `locale` | `string` (optional) |

Example:

```ts
formatNumberAsPercent(0.123); // "12.3%"
```

### `formatNumberToDecimal`

Formats a number with a fixed number of decimal places, ungrouped, rounding half away from zero (`1.005` to 2 places is `"1.01"`), and never as `"-0.00"`. `locale` sets the decimal mark and digits, defaulting to "en-US"; an invalid one falls back to the runtime's. Returns `""` for a missing or non-finite value, and clamps `decimals` to 0–100 instead of throwing.

```ts
formatNumberToDecimal(value: number | null | undefined, decimals: number, options?: FormatNumberToDecimalOptions | null): string
```

Its options, `FormatNumberToDecimalOptions`:

| Option   | Type                |
| -------- | ------------------- |
| `locale` | `string` (optional) |

Example:

```ts
formatNumberToDecimal(3.14159, 2); // "3.14"
```

### `formatNumberWithGrouping`

Formats a number with thousands separators and a fixed number of decimals, none by default, rounding half away from zero and never showing `"-0"`. `locale` defaults to "en-US" (commas); an invalid one falls back to the runtime's, and for other Intl options use `formatNumberWithLocale`. Returns `""` for a missing or non-finite value, and clamps `decimals` to 0–100 instead of throwing.

```ts
formatNumberWithGrouping(value: number | null | undefined, decimals: number = 0, options?: FormatNumberWithGroupingOptions | null): string
```

Its options, `FormatNumberWithGroupingOptions`:

| Option   | Type                |
| -------- | ------------------- |
| `locale` | `string` (optional) |

Example:

```ts
formatNumberWithGrouping(1234567.891, 2); // "1,234,567.89"
```

### `formatNumberWithLocale`

Formats a number with a locale's separators, passing every other option to `Intl.NumberFormat`. The locale defaults to the runtime's (pass one for server rendering), and an invalid one falls back to it. A value that rounds to zero shows no minus unless `signDisplay` says otherwise. Returns `""` for a missing or non-finite value or options Intl rejects.

```ts
formatNumberWithLocale(value: number | null | undefined, options?: FormatNumberWithLocaleOptions | null): string
```

Its options, `FormatNumberWithLocaleOptions`:

| Option                     | Type                                                                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `locale`                   | `string` (optional)                                                                                                                          |
| `localeMatcher`            | `"lookup" \| "best fit" \| undefined` (optional)                                                                                             |
| `style`                    | `NumberFormatOptionsStyle \| undefined` (optional)                                                                                           |
| `currency`                 | `string \| undefined` (optional)                                                                                                             |
| `currencyDisplay`          | `NumberFormatOptionsCurrencyDisplay \| undefined` (optional)                                                                                 |
| `useGrouping`              | `NumberFormatOptionsUseGrouping \| undefined` (optional)                                                                                     |
| `minimumIntegerDigits`     | `number \| undefined` (optional)                                                                                                             |
| `minimumFractionDigits`    | `number \| undefined` (optional)                                                                                                             |
| `maximumFractionDigits`    | `number \| undefined` (optional)                                                                                                             |
| `minimumSignificantDigits` | `number \| undefined` (optional)                                                                                                             |
| `maximumSignificantDigits` | `number \| undefined` (optional)                                                                                                             |
| `numberingSystem`          | `string \| undefined` (optional)                                                                                                             |
| `compactDisplay`           | `"short" \| "long" \| undefined` (optional)                                                                                                  |
| `notation`                 | `"standard" \| "scientific" \| "engineering" \| "compact" \| undefined` (optional)                                                           |
| `signDisplay`              | `NumberFormatOptionsSignDisplay \| undefined` (optional)                                                                                     |
| `unit`                     | `string \| undefined` (optional)                                                                                                             |
| `unitDisplay`              | `"short" \| "long" \| "narrow" \| undefined` (optional)                                                                                      |
| `currencySign`             | `"standard" \| "accounting" \| undefined` (optional)                                                                                         |
| `roundingPriority`         | `"auto" \| "morePrecision" \| "lessPrecision" \| undefined` (optional)                                                                       |
| `roundingIncrement`        | `1 \| 2 \| 5 \| 10 \| 20 \| 25 \| 50 \| 100 \| 200 \| 250 \| 500 \| 1000 \| 2000 \| 2500 \| 5000 \| undefined` (optional)                    |
| `roundingMode`             | `"ceil" \| "floor" \| "expand" \| "trunc" \| "halfCeil" \| "halfFloor" \| "halfExpand" \| "halfTrunc" \| "halfEven" \| undefined` (optional) |
| `trailingZeroDisplay`      | `"auto" \| "stripIfInteger" \| undefined` (optional)                                                                                         |

Example:

```ts
formatNumberWithLocale(1234567.89, { locale: "de-DE" }); // "1.234.567,89"
```

### `isNumber`

Checks whether a value is a finite number, so `NaN`, ±Infinity and numeric strings fail.

```ts
isNumber(value: unknown): value is number
```

Example:

```ts
isNumber(Number.NaN); // false
```

### `isNumberEven`

Checks whether a number is an even integer. Fractions, `NaN`, ±Infinity, `null` and `undefined` are neither odd nor even, so they return `false`.

```ts
isNumberEven(value: number | null | undefined): boolean
```

Examples:

```ts
isNumberEven(4); // true
isNumberEven(null); // false
```

### `isNumberInRange`

Checks whether a number lies within an inclusive range. A missing bound leaves that side open, and inverted bounds are swapped. `NaN` as the value or a bound, `null` and `undefined` return `false`.

```ts
isNumberInRange(value: number | null | undefined, options?: IsNumberInRangeOptions | null): boolean
```

Its options, `IsNumberInRangeOptions`:

| Option | Type                        |
| ------ | --------------------------- |
| `min`  | `number \| null` (optional) |
| `max`  | `number \| null` (optional) |

Example:

```ts
isNumberInRange(5, { min: 1, max: 10 }); // true
```

### `isNumberInteger`

Checks whether a number is an integer; `NaN`, ±Infinity, `null` and `undefined` are not.

```ts
isNumberInteger(value: number | null | undefined): boolean
```

Example:

```ts
isNumberInteger(5.5); // false
```

### `isNumberNegative`

Checks whether a number is below zero; `-0`, `NaN`, `null` and `undefined` are not.

```ts
isNumberNegative(value: number | null | undefined): boolean
```

Example:

```ts
isNumberNegative(-5); // true
```

### `isNumberOdd`

Checks whether a number is an odd integer. Fractions, `NaN`, ±Infinity, `null` and `undefined` are neither odd nor even, so they return `false`.

```ts
isNumberOdd(value: number | null | undefined): boolean
```

Examples:

```ts
isNumberOdd(5); // true
isNumberOdd(2.5); // false
```

### `isNumberPositive`

Checks whether a number is above zero; `0`, `NaN`, `null` and `undefined` are not.

```ts
isNumberPositive(value: number | null | undefined): boolean
```

Example:

```ts
isNumberPositive(5); // true
```

### `mapNumberToRange`

Maps a number linearly from one range onto another, extrapolating outside the input range rather than clamping; an inverted target range maps in reverse. An empty input range (`fromMin` equal to `fromMax`) has no slope, so it gives `NaN`, as do a missing bound, `null` options and a non-number value.

```ts
mapNumberToRange(value: number | null | undefined, options: MapNumberToRangeOptions | null | undefined): number
```

Its options, `MapNumberToRangeOptions`:

| Option    | Type     |
| --------- | -------- |
| `fromMin` | `number` |
| `fromMax` | `number` |
| `toMin`   | `number` |
| `toMax`   | `number` |

Example:

```ts
mapNumberToRange(5, { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 }); // 50
```

### `parseStringToNumber`

Parses a decimal string to a number, or `null` — never a guess. `Number("")` is 0 and `Number("0x10")` is 16; both are `null` here, as is anything but plain decimal. So is a magnitude past `Number.MAX_SAFE_INTEGER`, where `"9007199254740993"` would silently become 9007199254740992.

```ts
parseStringToNumber(value: string | null | undefined): number | null
```

Example:

```ts
parseStringToNumber("12.5"); // 12.5
```

### `roundNumberToDecimal`

Rounds a number to N decimal places, half away from zero, on the decimal it prints as — so `1.005` rounds to `1.01` and `-0.125` to `-0.13`, where `Math.round(x * 100) / 100` gives `1` and `-0.12`. Negative places round to tens, hundreds and so on; a huge count leaves the value as it is. `NaN` and ±Infinity pass through; a non-number or non-finite places give `NaN`.

```ts
roundNumberToDecimal(value: number | null | undefined, decimals: number | null | undefined): number
```

Example:

```ts
roundNumberToDecimal(1.005, 2); // 1.01
```

### `roundNumberToNearest`

Rounds a number to the nearest multiple of a step, half away from zero, and returns it at the step's decimal places, so `(0.3, 0.1)` is `0.3`, not `0.30000000000000004`. A zero or non-finite step has no multiples, so it gives `NaN`, as does a non-number value; the step's sign is ignored.

```ts
roundNumberToNearest(value: number | null | undefined, step: number | null | undefined): number
```

Example:

```ts
roundNumberToNearest(0.7, 0.25); // 0.75
```

### `sanitizeDecimalInput`

Strips a numeric-input string down to ASCII digits and the first decimal mark, written as the locale's ("," for de-DE, so "1.234,5" is "1234,5"). `locale` defaults to "en-US"; "." also reads as the decimal mark where it isn't the group mark. `null` and `undefined` read as empty.

```ts
sanitizeDecimalInput(input: string | null | undefined, options?: SanitizeDecimalInputOptions | null): string
```

Its options, `SanitizeDecimalInputOptions`:

| Option   | Type                |
| -------- | ------------------- |
| `locale` | `string` (optional) |

Example:

```ts
sanitizeDecimalInput("$1,2.3.4"); // "12.34"
```

### `stripNumberLeadingZeros`

Strips leading zeros from a string of digits, keeping one zero for an all-zero string. Anything that isn't only digits comes back unchanged; `null` and `undefined` read as empty.

```ts
stripNumberLeadingZeros(value: string | null | undefined): string
```

Example:

```ts
stripNumberLeadingZeros("0045"); // "45"
```
