# `currency`

[← All modules](README.md)

Format money from minor units, convert by ISO 4217 minor units, parse typed amounts, and compute tax and discounts in exact decimals. Import from `@timonwa/app-utilities`.

A typical use:

```ts
formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }); // "₦1,234.50"
const amount = parseCurrencyString(input); // number | null — "free" is not 0
```

## Functions

[`convertCurrencyAmount`](#convertcurrencyamount) · [`convertCurrencyFromMinorUnit`](#convertcurrencyfromminorunit) · [`convertCurrencyToMinorUnit`](#convertcurrencytominorunit) · [`formatCompactCurrencyAmount`](#formatcompactcurrencyamount) · [`formatCurrencyAmountWithoutSymbol`](#formatcurrencyamountwithoutsymbol) · [`formatCurrencyFromMinorUnit`](#formatcurrencyfromminorunit) · [`formatCurrencyMapFromMinorUnits`](#formatcurrencymapfromminorunits) · [`getCurrencyAmountAfterDiscount`](#getcurrencyamountafterdiscount) · [`getCurrencyAmountWithTax`](#getcurrencyamountwithtax) · [`getCurrencyDiscountAmount`](#getcurrencydiscountamount) · [`getCurrencyFractionDigits`](#getcurrencyfractiondigits) · [`getCurrencySymbol`](#getcurrencysymbol) · [`getCurrencyTaxAmount`](#getcurrencytaxamount) · [`getRoundedCurrencyAmount`](#getroundedcurrencyamount) · [`isValidCurrencyAmount`](#isvalidcurrencyamount) · [`isValidCurrencyString`](#isvalidcurrencystring) · [`parseCurrencyString`](#parsecurrencystring)

### `convertCurrencyAmount`

Multiplies an amount by an exchange rate. Nothing more — rate sourcing, spread, and rounding policy are the app's.

```ts
convertCurrencyAmount(amount: number, exchangeRate: number): number
```

Example:

```ts
convertCurrencyAmount(100, 1.5); // 150
```

### `convertCurrencyFromMinorUnit`

Minor units to main units — kobo to naira, cents to dollars. Pass the currency so its ISO 4217 divisor is used: 100 for NGN and HUF, 1 for JPY, 1000 for KWD. Without one it assumes the common two-decimal case. A non-number gives `NaN`.

```ts
convertCurrencyFromMinorUnit(amount: number | null | undefined, currency?: string | null): number
```

Examples:

```ts
convertCurrencyFromMinorUnit(1250); // 12.5
convertCurrencyFromMinorUnit(1250, "JPY"); // 1250
```

### `convertCurrencyToMinorUnit`

Main units to minor units — naira to kobo, dollars to cents — using the currency's ISO 4217 minor units (100 for USD and HUF, 1 for JPY, 1000 for KWD). Unlike other `convert*` functions it rounds: to the nearest whole minor unit, half away from zero (`1.005` is `101`, `-0.005` is `-1`), because minor units are integers. A non-number gives `NaN`.

```ts
convertCurrencyToMinorUnit(amount: number | null | undefined, currency?: string | null): number
```

Examples:

```ts
convertCurrencyToMinorUnit(12.5); // 1250
convertCurrencyToMinorUnit(1000, "HUF"); // 100000
```

### `formatCompactCurrencyAmount`

Formats a main-unit amount in compact notation for dashboards — "₦1.5M", "$2.3K". Takes MAIN units, unlike the minor-unit formatters. `compactDisplay: "long"` spells out scale and currency ("1.5 million US dollars") for an `aria-label`; the default is "short". Returns `""` for a missing or non-finite amount or a currency Intl rejects. The locale defaults to the runtime's (pass one for server rendering); an invalid one falls back.

```ts
formatCompactCurrencyAmount(amount: number | null | undefined, currency: string | null | undefined, options?: FormatCompactCurrencyAmountOptions | null): string
```

Its options, `FormatCompactCurrencyAmountOptions`:

| Option           | Type                           | Description                                                                      |
| ---------------- | ------------------------------ | -------------------------------------------------------------------------------- |
| `locale`         | `string` (optional)            | Defaults to the runtime's; an invalid one falls back to it.                      |
| `compactDisplay` | `"short" \| "long"` (optional) | "long" names scale and currency ("1.5 million US dollars"). Defaults to "short". |

Example:

```ts
formatCompactCurrencyAmount(1_500_000, "NGN", { locale: "en-NG" }); // "₦1.5M"
```

### `formatCurrencyAmountWithoutSymbol`

Formats a main-unit amount with locale-aware separators and fixed decimals but no symbol, for a field or column that already names the currency: the currency's display digits (0 for JPY), else 2, and never `"-0.00"`. Returns `""` for a missing or non-finite amount. The locale defaults to the runtime's; pass one for server rendering.

```ts
formatCurrencyAmountWithoutSymbol(amount: number | null | undefined, options?: FormatCurrencyAmountWithoutSymbolOptions | null): string
```

Its options, `FormatCurrencyAmountWithoutSymbolOptions`:

| Option     | Type                | Description                                                                      |
| ---------- | ------------------- | -------------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | Defaults to the runtime's; an invalid one falls back to it.                      |
| `currency` | `string` (optional) | An ISO 4217 code such as "JPY" that sets the decimals; unset or unknown gives 2. |

Example:

```ts
formatCurrencyAmountWithoutSymbol(1500, { locale: "en-US", currency: "JPY" }); // "1,500"
```

### `formatCurrencyFromMinorUnit`

Formats a minor-unit amount (kobo, cents) as a currency string, exact at any size: it moves the decimal point by the ISO 4217 minor units and shows Intl's display digits, so 12345 HUF fillér is 123 forints, and never shows `"-$0.00"`. Returns `""` for a missing or non-finite amount and for a missing currency or one Intl rejects, never the bare minor units. The locale defaults to the runtime's; pass one for server rendering.

```ts
formatCurrencyFromMinorUnit(minorUnitAmount: number | bigint | null | undefined, currency: string | null | undefined, options?: FormatCurrencyFromMinorUnitOptions | null): string
```

Its options, `FormatCurrencyFromMinorUnitOptions`:

| Option   | Type                | Description                                                 |
| -------- | ------------------- | ----------------------------------------------------------- |
| `locale` | `string` (optional) | Defaults to the runtime's; an invalid one falls back to it. |

Example:

```ts
formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }); // "₦1,234.50"
```

### `formatCurrencyMapFromMinorUnits`

Formats a currency-code → minor-unit-amount map as display strings for a stat card, sorted by descending main-unit face value (no exchange rates), so ¥1,000 ranks above $45 (4500 cents). Non-finite totals and codes Intl rejects are always dropped; `hideZero`, on by default, also drops zero totals but keeps negative ones. `null` reads as `{}`. The locale defaults to the runtime's; pass one for server rendering.

```ts
formatCurrencyMapFromMinorUnits(values: Record<string, number> | null | undefined, options?: FormatCurrencyMapFromMinorUnitsOptions | null): string[]
```

Its options, `FormatCurrencyMapFromMinorUnitsOptions`:

| Option     | Type                 | Description                                                    |
| ---------- | -------------------- | -------------------------------------------------------------- |
| `locale`   | `string` (optional)  | Defaults to the runtime's; an invalid one falls back to it.    |
| `hideZero` | `boolean` (optional) | Drops zero totals but keeps negative ones. Defaults to `true`. |

Example:

```ts
formatCurrencyMapFromMinorUnits({ NGN: 12_000_000, USD: 4500 }, { locale: "en-NG" }); // ["₦120,000.00", "US$45.00"]
```

### `getCurrencyAmountAfterDiscount`

What remains after a percentage discount. The percentage is not clamped, so over 100 gives a negative price, and the result is unrounded; round it with `getRoundedCurrencyAmount` before showing or charging it.

```ts
getCurrencyAmountAfterDiscount(originalPrice: number, discountPercentage: number): number
```

Example:

```ts
getCurrencyAmountAfterDiscount(100, 20); // 80
```

### `getCurrencyAmountWithTax`

A price with tax added, given a percentage rate. The rate is not clamped and the result is unrounded (`9.99` at 7.5% is `10.73925`); round it with `getRoundedCurrencyAmount` before showing or charging it.

```ts
getCurrencyAmountWithTax(price: number, taxRate: number): number
```

Example:

```ts
getCurrencyAmountWithTax(100, 7.5); // 107.5
```

### `getCurrencyDiscountAmount`

The discount portion of a price, given a percentage. The percentage is not clamped (150 or -10 are applied as given) and the result is unrounded; round it with `getRoundedCurrencyAmount` before showing or charging it.

```ts
getCurrencyDiscountAmount(originalPrice: number, discountPercentage: number): number
```

Example:

```ts
getCurrencyDiscountAmount(100, 20); // 20
```

### `getCurrencyFractionDigits`

How many minor-unit digits a currency has, from ISO 4217 — 2 for NGN, USD and HUF, 0 for JPY, 3 for KWD and IQD. Read from the ISO table first because Intl reports display digits (0 for HUF), not minor units; a code missing from the table falls back to Intl, and an unknown or missing code to 2. The code is case-insensitive.

```ts
getCurrencyFractionDigits(currency: string | null | undefined): number
```

Example:

```ts
getCurrencyFractionDigits("HUF"); // 2
```

### `getCurrencySymbol`

The symbol a currency renders with — resolved from Intl, not a hand-kept map. The locale matters: "USD" is "$" in en-US but "US$" in en-NG, which is Intl being right, not wrong. The locale defaults to the runtime locale; pass one for server rendering. Returns `""` for a code or locale Intl rejects.

```ts
getCurrencySymbol(currency: string | null | undefined, locale?: string): string
```

Examples:

```ts
getCurrencySymbol("NGN", "en-NG"); // "₦"
getCurrencySymbol("USD", "en-US"); // "$"
```

### `getCurrencyTaxAmount`

The tax portion of a price, given a percentage rate. The rate is not clamped (a negative one gives a negative tax) and the result is unrounded; round it with `getRoundedCurrencyAmount` before showing or charging it.

```ts
getCurrencyTaxAmount(price: number, taxRate: number): number
```

Example:

```ts
getCurrencyTaxAmount(100, 7.5); // 7.5
```

### `getRoundedCurrencyAmount`

Rounds a main-unit amount to 2 decimals by default — the half-up rounding a customer expects on a receipt, applied away from zero for negatives and on the decimal the amount prints as, so `1.005` is `1.01`, not `1`. A non-number amount or a non-finite `fractionDigits` gives `NaN` rather than an unrounded amount; `null` digits read as 2.

```ts
getRoundedCurrencyAmount(amount: number | null | undefined, fractionDigits?: number | null): number
```

Example:

```ts
getRoundedCurrencyAmount(12.3456); // 12.35
```

### `isValidCurrencyAmount`

Whether a value is a finite, non-negative number — the minimum bar for an amount of money a form should accept.

```ts
isValidCurrencyAmount(amount: number | null | undefined): boolean
```

Examples:

```ts
isValidCurrencyAmount(-1); // false
isValidCurrencyAmount(12.5); // true
```

### `isValidCurrencyString`

Whether a string parses to a valid non-negative amount under `parseCurrencyString`'s strict rules, so `"1,5"` and `"5 apples 3"` are invalid.

```ts
isValidCurrencyString(value: string | null | undefined): boolean
```

Examples:

```ts
isValidCurrencyString("₦1,200.50"); // true
isValidCurrencyString("free"); // false
```

### `parseCurrencyString`

Parses a currency string such as `"$1,234.50"` or `"(₦1,234)"` into a number, or `null` when it isn't one — it never guesses. Symbols, codes and spaces only at the edges; a sign or accounting parentheses make it negative. `decimalSeparator` fixes the decimal point; without it, the last of `.` and `,` is the decimal point when both appear (`"1.234,56"`) and `.` when only one kind does. Thousands groups must be exactly 3 digits, so `"1,5"` is `null`.

```ts
parseCurrencyString(value: string | null | undefined, options?: ParseCurrencyStringOptions | null): number | null
```

Its options, `ParseCurrencyStringOptions`:

| Option             | Type                    | Description                                                                                                                          |
| ------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `decimalSeparator` | `"." \| ","` (optional) | Forces the decimal mark, so the other one must form 3-digit groups. Unset, it is the last of "." and "," when both appear, else ".". |

Examples:

```ts
parseCurrencyString("₦1,234.50"); // 1234.5
parseCurrencyString("1.234,50"); // 1234.5
parseCurrencyString("1,5"); // null
```
