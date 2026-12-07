# `country`

[← All modules](README.md)

Look up countries by ISO code, dial code or name, with flags and names in any language. Import from `@timonwa/app-utilities`.

A typical use:

```ts
getCountryByCode("NG")?.flag; // "🇳🇬"
searchCountriesByName(query); // filter a country picker as the user types; accents ignored
```

## Functions

[`getCountryByCode`](#getcountrybycode) · [`getCountryByDialCode`](#getcountrybydialcode) · [`getCountryByName`](#getcountrybyname) · [`getCountryDisplayName`](#getcountrydisplayname) · [`searchCountriesByName`](#searchcountriesbyname)

### `getCountryByCode`

Looks a country up by its ISO 3166-1 alpha-2 code, ignoring case and surrounding spaces.

Returns the frozen list entry, or `undefined` for an unknown code, `null` or `undefined`.

```ts
getCountryByCode(code: string | null | undefined): Country | undefined
```

Example:

```ts
getCountryByCode("ng")?.name; // "Nigeria"
```

### `getCountryByDialCode`

Looks a country up by its international dial code, with or without the `+`.

A dial code several entries share returns the most populous of them: `+1` is the US, `+7` Russia, `+44` the UK, `+47` Norway, `+358` Finland, `+262` Réunion, `+61` Australia. Prefer the ISO code as the identifier and treat the dial code as display data.

```ts
getCountryByDialCode(dialCode: string | null | undefined): Country | undefined
```

Examples:

```ts
getCountryByDialCode("+234")?.code; // "NG"
getCountryByDialCode("234")?.code; // "NG"
```

### `getCountryByName`

Looks a country up by its full name, ignoring case, accents and surrounding spaces.

Matches the English name ("cote d'ivoire" finds Côte d'Ivoire), names earlier releases used ("Turkey", "Syrian Arab Republic") and common alternatives ("Burma", "Cabo Verde"). With `locale` it also matches the `Intl.DisplayNames` name in that language ("Deutschland" for `"de"`); where `Intl.DisplayNames` is missing (Hermes) or the locale is invalid, English only.

```ts
getCountryByName(name: string | null | undefined, options: GetCountryByNameOptions | null = {}): Country | undefined
```

Its options, `GetCountryByNameOptions`:

| Option   | Type                | Description                                                                    |
| -------- | ------------------- | ------------------------------------------------------------------------------ |
| `locale` | `string` (optional) | Also matches names in this language, such as "de"; English names always match. |

Example:

```ts
getCountryByName("reunion")?.name; // "Réunion"
```

### `getCountryDisplayName`

A country's name in the user's language, via `Intl.DisplayNames`: "DE" is "Deutschland" in German.

The code is read like `getCountryByCode`, so an unknown code, `null` or `undefined` returns `undefined`. `locale` defaults to the runtime's. Where `Intl.DisplayNames` is missing (React Native's Hermes), the locale is invalid or it has no name, the list's English name is returned.

```ts
getCountryDisplayName(code: string | null | undefined, options: GetCountryDisplayNameOptions | null = {}): string | undefined
```

Its options, `GetCountryDisplayNameOptions`:

| Option   | Type                | Description                                                                 |
| -------- | ------------------- | --------------------------------------------------------------------------- |
| `locale` | `string` (optional) | Defaults to the runtime's; English if invalid or without Intl.DisplayNames. |

Example:

```ts
getCountryDisplayName("DE", { locale: "de" }); // "Deutschland"
```

### `searchCountriesByName`

All countries whose name contains the query, ignoring case and accents — for filtering a country picker as the user types ("curacao" finds Curaçao).

An empty query returns everything, so an untouched search box shows the full list. Names earlier releases used ("Turkey") and common alternatives ("Burma") match too. With `locale` the `Intl.DisplayNames` name in that language matches as well as the English one ("deutsch" for `"de"`); where `Intl.DisplayNames` is missing (Hermes) or the locale is invalid, English only.

```ts
searchCountriesByName(query: string | null | undefined, options: SearchCountriesByNameOptions | null = {}): readonly Country[]
```

Its options, `SearchCountriesByNameOptions`:

| Option   | Type                | Description                                                                    |
| -------- | ------------------- | ------------------------------------------------------------------------------ |
| `locale` | `string` (optional) | Also matches names in this language, such as "de"; English names always match. |

Example:

```ts
searchCountriesByName("guinea").length; // 4
```

## Constants

### `COUNTRIES_LIST`

All 250 countries and territories, sorted by English name — the name, flag emoji, ISO 3166-1 alpha-2 code, and international dial code of each.

The list and its entries are frozen. Every code is ISO 3166-1 alpha-2 except `XK` (Kosovo), a user-assigned code the European Commission and Unicode CLDR use. Being `as const`, the list types `CountryCode` as the union of its codes, so `"XX"` fails to compile.

```ts
const COUNTRIES_LIST: readonly [{ readonly name: "Afghanistan"; readonly flag: "🇦🇫"; readonly code: "AF"; readonly dialCode: "+93"; }, { readonly name: "Åland Islands"; readonly flag: "🇦🇽"; readonly code: "AX"; readonly dialCode: "+358"; }, ... 247 more ..., { ...; }];
```

## Types

### `Country`

One entry of `COUNTRIES_LIST`, for phone inputs, country pickers and address forms. Which country a form preselects, and country-to-currency or time-zone maps, are app config.

| Property   | Type     | Description                                                                     |
| ---------- | -------- | ------------------------------------------------------------------------------- |
| `name`     | `string` | The English name; `getCountryDisplayName` gives it in other languages.          |
| `flag`     | `string` | The flag emoji, a pair of regional indicator symbols.                           |
| `code`     | `string` | ISO 3166-1 alpha-2, uppercase, such as "NG"; Kosovo has the user-assigned "XK". |
| `dialCode` | `string` | "+" then digits, such as "+234"; NANP territories add the area code ("+1684").  |

### `CountryCode`

The union of every code in the list: the ISO 3166-1 alpha-2 codes plus Kosovo's `XK`.

```ts
type CountryCode = (typeof COUNTRIES_LIST)[number]["code"];
```
