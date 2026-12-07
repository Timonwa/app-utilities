# `string`

[← All modules](README.md)

Change case, slugify, truncate, mask and clean strings, keeping emoji and every script whole. Import from `@timonwa/app-utilities`.

A typical use:

```ts
convertStringToKebabCase("v2 Rollout"); // "v2-rollout" — digits stay attached
truncateString(title, 60); // never exceeds 60, ellipsis included
maskString(cardNumber); // "••••••••••••4242"
```

## Functions

[`capitalizeString`](#capitalizestring) · [`convertStringToCamelCase`](#convertstringtocamelcase) · [`convertStringToKebabCase`](#convertstringtokebabcase) · [`convertStringToSnakeCase`](#convertstringtosnakecase) · [`convertStringToTitleCase`](#convertstringtotitlecase) · [`convertStringToUpperSnakeCase`](#convertstringtouppersnakecase) · [`countWordsInString`](#countwordsinstring) · [`createSlugFromNameAndId`](#createslugfromnameandid) · [`createSlugFromString`](#createslugfromstring) · [`decodeBase64Url`](#decodebase64url) · [`decodeHtmlEntities`](#decodehtmlentities) · [`encodeBase64Url`](#encodebase64url) · [`escapeHtml`](#escapehtml) · [`extractIdFromSlug`](#extractidfromslug) · [`extractNameFromSlug`](#extractnamefromslug) · [`extractSocialUsername`](#extractsocialusername) · [`extractUuidFromPath`](#extractuuidfrompath) · [`formatCountWithNoun`](#formatcountwithnoun) · [`getInitialsFromName`](#getinitialsfromname) · [`humanizeConstant`](#humanizeconstant) · [`isStringPalindrome`](#isstringpalindrome) · [`joinFullName`](#joinfullname) · [`maskString`](#maskstring) · [`normalizeEmailAddress`](#normalizeemailaddress) · [`normalizeStringWhitespace`](#normalizestringwhitespace) · [`reverseString`](#reversestring) · [`serializeJsonLd`](#serializejsonld) · [`splitFullName`](#splitfullname) · [`stripHtmlTagsFromString`](#striphtmltagsfromstring) · [`stripToAlphanumeric`](#striptoalphanumeric) · [`truncateString`](#truncatestring)

### `capitalizeString`

Upper-cases the first character and leaves the rest alone, so "McDonald" stays "McDonald".

Unlike es-toolkit's `capitalize`, the remainder is never lower-cased. A first letter whose capital is more than one letter ("ß" → "SS", "ﬁ" → "FI") is kept as written. `locale` applies its casing rules ("istanbul" → "İstanbul" for `"tr"`); without one, or with an invalid one, the casing is locale-independent. `null` and `undefined` read as `""`.

```ts
capitalizeString(value: string | null | undefined, options: CapitalizeStringOptions | null = {}): string
```

Its options, `CapitalizeStringOptions`:

| Option   | Type                | Description                                                                  |
| -------- | ------------------- | ---------------------------------------------------------------------------- |
| `locale` | `string` (optional) | Casing rules, such as "tr"; none or an invalid one gives locale-free casing. |

Example:

```ts
capitalizeString("élan"); // "Élan"
```

### `convertStringToCamelCase`

Converts a string to camelCase, keeping digits attached to their word ("v2 rollout" becomes "v2Rollout").

Words split on spaces, punctuation and camelCase humps in any script; an acronym's plural stays one word ("userIDs" → "userIds"). Returns `""` when there are no words.

```ts
convertStringToCamelCase(value: string | null | undefined): string
```

Example:

```ts
convertStringToCamelCase("Hello wörld"); // "helloWörld"
```

### `convertStringToKebabCase`

Converts a string to kebab-case, keeping digits attached to their word ("v2 Rollout" becomes "v2-rollout").

Words split on spaces, punctuation and camelCase humps in any script; an acronym's plural stays one word ("userIDs" → "user-ids"). Returns `""` when there are no words.

```ts
convertStringToKebabCase(value: string | null | undefined): string
```

Example:

```ts
convertStringToKebabCase("getUserIDs"); // "get-user-ids"
```

### `convertStringToSnakeCase`

Converts a string to snake_case, keeping digits attached to their word ("v2 Rollout" becomes "v2_rollout").

Words split on spaces, punctuation and camelCase humps in any script; an acronym's plural stays one word ("userIDs" → "user_ids"). Returns `""` when there are no words.

```ts
convertStringToSnakeCase(value: string | null | undefined): string
```

Example:

```ts
convertStringToSnakeCase("HelloWorld"); // "hello_world"
```

### `convertStringToTitleCase`

Title-cases an identifier or phrase word by word: "user.first_name" becomes "User First Name".

Words split on spaces, punctuation and camelCase humps, and the rest of each word is lower-cased, so "McDonald" becomes "Mc Donald": use `capitalizeString` per word for a name. `locale` applies its casing rules ("istanbul" → "İstanbul" for `"tr"`); without one the casing is locale-independent. Returns `""` when there are no words.

```ts
convertStringToTitleCase(value: string | null | undefined, options: ConvertStringToTitleCaseOptions | null = {}): string
```

Its options, `ConvertStringToTitleCaseOptions`:

| Option   | Type                | Description                                                                  |
| -------- | ------------------- | ---------------------------------------------------------------------------- |
| `locale` | `string` (optional) | Casing rules, such as "tr"; none or an invalid one gives locale-free casing. |

Example:

```ts
convertStringToTitleCase("helloWorld"); // "Hello World"
```

### `convertStringToUpperSnakeCase`

Converts a string to UPPER_SNAKE_CASE in ASCII, the form of an environment variable or a constant.

Accents fold ("wörld" → "WORLD", "Straße" → "STRASSE") and digits stay attached to their word ("v2 rollout" → "V2_ROLLOUT"). Letters with no ASCII form (Cyrillic, CJK) are dropped, and a word left empty adds no underscore. Returns `""` when there are no words.

```ts
convertStringToUpperSnakeCase(value: string | null | undefined): string
```

Example:

```ts
convertStringToUpperSnakeCase("hello wörld"); // "HELLO_WORLD"
```

### `countWordsInString`

Counts the words in a string, including Chinese, Japanese and Thai, which put no spaces between words; 0 for empty or blank input.

Whitespace separates words, so "e-mail" and "don't" count once. A run in an unspaced script is split with `Intl.Segmenter`'s dictionary ("我喜欢学习中文" is 4), tuned by `locale` (default: the runtime's). Where `Intl.Segmenter` is missing (Hermes) such a run counts as one.

```ts
countWordsInString(value: string | null | undefined, options: CountWordsInStringOptions | null = {}): number
```

Its options, `CountWordsInStringOptions`:

| Option   | Type                | Description                                                                  |
| -------- | ------------------- | ---------------------------------------------------------------------------- |
| `locale` | `string` (optional) | Tunes Intl.Segmenter for scripts such as Chinese. Defaults to the runtime's. |

Example:

```ts
countWordsInString("hello world"); // 2
```

### `createSlugFromNameAndId`

Builds a `name-id` URL slug that `extractIdFromSlug` and `extractNameFromSlug` can take apart again.

The name is slugified like `createSlugFromString` ("Straße" → "strasse") and the id is percent-encoded. An id containing `-` must be a UUID; alphanumeric and UUID ids round-trip. A missing name gives the bare id. A missing or empty id returns `""`, since a name alone would be read back as its last word being the id.

```ts
createSlugFromNameAndId(name: string | null | undefined, id: string | null | undefined): string
```

Example:

```ts
createSlugFromNameAndId("Summer Fête!", "a1b2"); // "summer-fete-a1b2"
```

### `createSlugFromString`

A lowercase, hyphenated URL slug from any text: accents folded ("Fête" → "fete"), apostrophes dropped ("Don't" → "dont"), other punctuation runs one hyphen. `maxLength` cuts at the last whole word that fits. Scripts with no ASCII form (Cyrillic, CJK) are dropped, so the result can be `""` — fall back to an id.

```ts
createSlugFromString(text: string | null | undefined, options: CreateSlugFromStringOptions | null = {}): string
```

Its options, `CreateSlugFromStringOptions`:

| Option      | Type                | Description                                                                    |
| ----------- | ------------------- | ------------------------------------------------------------------------------ |
| `maxLength` | `number` (optional) | Cuts at the last whole word that fits; ignored unless a positive whole number. |

Example:

```ts
createSlugFromString("Summer Fête: Don't Miss It!"); // "summer-fete-dont-miss-it"
```

### `decodeBase64Url`

Decodes a base64url string — base64 with `-`/`_` instead of `+`/`/`, and padding dropped. That is the encoding used by JWT segments and by URL-safe tokens.

Returns `null` for anything undecodable — a character outside the alphabet, a bad length or bytes that are not valid UTF-8 — so failure is never mistaken for a payload. `null`, `undefined` and `""` decode to `""`.

```ts
decodeBase64Url(value: string | null | undefined): string | null
```

Example:

```ts
decodeBase64Url("eyJhIjoxfQ"); // '{"a":1}'
```

### `decodeHtmlEntities`

Decodes HTML character references back to text: numeric ones (`&#39;`, `&#x2019;`) and the common named ones (`&amp;`, `&nbsp;`, `&mdash;`…). One pass, so `&amp;lt;` becomes the literal `&lt;`, never `<`. Unknown names are left as written.

```ts
decodeHtmlEntities(text: string | null | undefined): string
```

Example:

```ts
decodeHtmlEntities("Tom &amp; Jerry&#39;s &mdash; &#x1F600;"); // "Tom & Jerry's — 😀"
```

### `encodeBase64Url`

Encodes a string as base64url — base64 with `-`/`_` instead of `+`/`/` and no padding, the encoding JWT segments and URL-safe tokens use. The inverse of `decodeBase64Url`.

```ts
encodeBase64Url(value: string | null | undefined): string
```

Example:

```ts
encodeBase64Url('{"a":1}'); // "eyJhIjoxfQ"
```

### `escapeHtml`

Escapes `& < > " '` so text can sit inside HTML element content or a quoted attribute value without changing the markup. It does not make a value safe as a URL (`javascript:` survives escaping), inside `<script>` or `<style>`, or in an unquoted attribute — check those separately.

```ts
escapeHtml(text: string | null | undefined): string
```

Example:

```ts
escapeHtml("<b>Tom & Jerry's</b>"); // "&lt;b&gt;Tom &amp; Jerry&#39;s&lt;/b&gt;"
```

### `extractIdFromSlug`

Returns the id from a `name-id` slug — a trailing UUID whole, otherwise the URL-decoded segment after the last hyphen.

The inverse of `createSlugFromNameAndId`. An id containing `-` must be a UUID; any other is cut at its last hyphen. A malformed `%` escape is read as typed instead of throwing. Returns `undefined` when there is no id (`""`, `null`, `"name-"`).

```ts
extractIdFromSlug(slug: string | null | undefined): string | undefined
```

Example:

```ts
extractIdFromSlug("summer-fete-a1b2"); // "a1b2"
```

### `extractNameFromSlug`

Returns the name from a `name-id` slug — everything before the id, URL-decoded, with hyphens turned into spaces.

The id is a trailing UUID whole, otherwise the segment after the last hyphen, so an id containing `-` must be a UUID. A malformed `%` escape is read as typed instead of throwing. Returns `undefined` when the slug has no name part (`"a1b2"`, `""`, `null`).

```ts
extractNameFromSlug(slug: string | null | undefined): string | undefined
```

Example:

```ts
extractNameFromSlug("summer-fete-a1b2"); // "summer fete"
```

### `extractSocialUsername`

Pulls a handle out of whatever a user pasted into a "social link" field — a profile URL, a bare `@handle`, or the handle alone.

Reads Instagram, X/Twitter, Facebook, TikTok, LinkedIn, Threads, Bluesky, GitHub and YouTube URLs, with or without the scheme or a `www.`, `m.`, `mobile.` or country subdomain. Returns `undefined` for another site, a URL naming no profile (an Instagram post, a YouTube `/channel/`), or anything but 1–253 letters, digits, `.`, `_`, `-` or `·` ("jane doe", "mailto:a@b.com").

```ts
extractSocialUsername(value: string | null | undefined): string | undefined
```

Examples:

```ts
extractSocialUsername("https://instagram.com/timonwa/"); // "timonwa"
extractSocialUsername("@timonwa"); // "timonwa"
```

### `extractUuidFromPath`

Pulls the first UUID out of a path, URL or storage key, wherever it sits, in its original case.

A UUID-shaped run inside a longer hex string is skipped. Returns `undefined` when there is none, and for `null` or `undefined`.

```ts
extractUuidFromPath(path: string | null | undefined): string | undefined
```

Example:

```ts
extractUuidFromPath("/f/3f2504e0-4f89-11d3-9a0c-0305e82c3301/raw/a.jpg"); // "3f2504e0-4f89-11d3-9a0c-0305e82c3301"
```

### `formatCountWithNoun`

A count with its noun in the plural form the locale's rules pick — "1 task", "3 tasks" — with the number localized too ("1,200 tasks").

A form containing `#` gets the number there instead of before it (`{ other: "#個" }` → "3個"). A missing form falls back to `other`; `locale` defaults to the runtime's, which an invalid one also falls back to, and English's rule is used where `Intl.PluralRules` is missing (Hermes). `includeCount: false` returns the noun alone; a non-finite count returns `""`.

```ts
formatCountWithNoun(count: number | null | undefined, forms: PluralForms | null | undefined, options: FormatCountWithNounOptions | null = {}): string
```

Its options, `FormatCountWithNounOptions`:

| Option         | Type                 | Description                                                                       |
| -------------- | -------------------- | --------------------------------------------------------------------------------- |
| `locale`       | `string` (optional)  | Plural rule and number format to use; none or an invalid one uses the runtime's.  |
| `includeCount` | `boolean` (optional) | false returns the noun alone, with any `#` placeholder dropped. Defaults to true. |

Example:

```ts
formatCountWithNoun(1200, { one: "task", other: "tasks" }, { locale: "en-US" }); // "1,200 tasks"
```

### `getInitialsFromName`

Up to two initials from a name — the first letter of its first and last words, uppercased.

"Ada King Lovelace" → "AL", "Cher" → "C". Leading punctuation is skipped, letters outside ASCII survive ("Émile Zola" → "ÉZ"), a two-letter capital gives its first ("ßeta" → "S"), and a name with no letter or digit returns `""`. `locale` applies its casing rules ("ışıl ince" → "Iİ" for `"tr"`); without one the casing is locale-independent.

```ts
getInitialsFromName(name: string | null | undefined, options: GetInitialsFromNameOptions | null = {}): string
```

Its options, `GetInitialsFromNameOptions`:

| Option   | Type                | Description                                                                  |
| -------- | ------------------- | ---------------------------------------------------------------------------- |
| `locale` | `string` (optional) | Casing rules, such as "tr"; none or an invalid one gives locale-free casing. |

Example:

```ts
getInitialsFromName("Ada King Lovelace"); // "AL"
```

### `humanizeConstant`

Turns a CONSTANT_NAME into a sentence-cased label: "ARTS_AND_CULTURE" → "Arts and culture".

Only the first word is capitalized, which reads correctly inside a sentence or a form field. Runs of underscores and spaces become one space and the ends are trimmed. `locale` applies its casing rules ("İZMİR" → "İzmir" for `"tr"`); without one the casing is locale-independent. `null` and `undefined` read as `""`.

```ts
humanizeConstant(value: string | null | undefined, options: HumanizeConstantOptions | null = {}): string
```

Its options, `HumanizeConstantOptions`:

| Option   | Type                | Description                                                                  |
| -------- | ------------------- | ---------------------------------------------------------------------------- |
| `locale` | `string` (optional) | Casing rules, such as "tr"; none or an invalid one gives locale-free casing. |

Example:

```ts
humanizeConstant("ARTS_AND_CULTURE"); // "Arts and culture"
```

### `isStringPalindrome`

Whether a string reads the same both ways, ignoring case, accents and anything that is not a letter or digit in any script — so "A man, a plan, a canal: Panama" qualifies.

`null` and `undefined` read as `""`, which is a palindrome.

```ts
isStringPalindrome(value: string | null | undefined): boolean
```

Examples:

```ts
isStringPalindrome("racecar"); // true
isStringPalindrome("hello"); // false
```

### `joinFullName`

Joins a first and last name into one display name, trimming each part and collapsing inner whitespace — the inverse of `splitFullName`. A missing part is skipped, so `(null, "Lovelace")` is `"Lovelace"`, never `" Lovelace"`. Joins in the order given; for family-name-first display, pass the parts in that order.

```ts
joinFullName(firstName: string | null | undefined, lastName: string | null | undefined): string
```

Example:

```ts
joinFullName(" Ada ", "Lovelace"); // "Ada Lovelace"
```

### `maskString`

Hides all but the trailing characters of a sensitive value, one `maskCharacter` (default "•") per hidden character.

Counts user-perceived characters, so an emoji or accented letter is hidden or shown whole (code points where `Intl.Segmenter` is missing). A value no longer than `visibleCharacters` is masked in full, as is any value when it is not a positive whole number. Bullets read badly aloud: give screen readers a label such as "card ending in 4242".

```ts
maskString(value: string | null | undefined, visibleCharacters = 4, options: MaskStringOptions | null = {}): string
```

Its options, `MaskStringOptions`:

| Option          | Type                        | Description                                                                       |
| --------------- | --------------------------- | --------------------------------------------------------------------------------- |
| `maskCharacter` | `string \| null` (optional) | Repeated once per hidden character. Defaults to "•"; `null` reads as the default. |

Examples:

```ts
maskString("4242424242424242"); // "••••••••••••4242"
maskString("4242424242424242", 4, { maskCharacter: "*" }); // "************4242"
```

### `normalizeEmailAddress`

The form to store and compare an email address in: trimmed, NFKC-normalized and lowercased, so `Ada@Example.com` and `ada@example.com` are one account.

Invisible format characters (zero-width spaces, soft hyphens, BOMs) are removed and NFKC folds full-width letters. Mainstream providers ignore the local part's case, though RFC 5321 allows it. It does not validate (use `validateEmail`) and does not strip Gmail dots or `+tags`, which are separate mailboxes at other providers.

```ts
normalizeEmailAddress(email: string | null | undefined): string
```

Example:

```ts
normalizeEmailAddress("  Ada.Lovelace@Example.COM "); // "ada.lovelace@example.com"
```

### `normalizeStringWhitespace`

Collapses every run of whitespace into a single space and trims the ends; `null` and `undefined` read as `""`.

```ts
normalizeStringWhitespace(value: string | null | undefined): string
```

Example:

```ts
normalizeStringWhitespace("hello    world "); // "hello world"
```

### `reverseString`

Reverses a string by user-perceived character, so emoji, flags and accented letters survive.

Reversing code points would swap a flag's two halves (🇳🇬 becomes 🇬🇳), split a ZWJ family emoji and move a combining accent onto the wrong letter. `null` and `undefined` read as `""`.

```ts
reverseString(value: string | null | undefined): string
```

Example:

```ts
reverseString("hello"); // "olleh"
```

### `serializeJsonLd`

JSON for an inline `<script type="application/ld+json">`: `JSON.stringify` with `<`, `>`, `&` and the U+2028/U+2029 separators written as `\u` escapes, so a `</script>` inside a title or description cannot close the tag. The output still parses to the same data. Throws like `JSON.stringify` on circular data and BigInt; `undefined` serializes as `"null"`.

```ts
serializeJsonLd(data: unknown): string
```

Example:

```ts
serializeJsonLd({ name: "</script>" }); // '{"name":"\\u003c/script\\u003e"}'
```

### `splitFullName`

Splits a full name into a first name and everything after it.

Deliberately naive: names do not decompose reliably, and guessing at particles or multi-word surnames gets it wrong more often than this does. Use it to prefill a form the person can correct, never as a source of truth.

```ts
splitFullName(fullName: string | null | undefined): { firstName: string; lastName: string; }
```

Examples:

```ts
splitFullName("Ada Lovelace"); // { firstName: "Ada", lastName: "Lovelace" }
splitFullName("Ada King Lovelace"); // { firstName: "Ada", lastName: "King Lovelace" }
```

### `stripHtmlTagsFromString`

Not a sanitizer — never use the output as safe HTML; it removes anything that looks like a tag, for a plain-text excerpt.

`<script>` and `<style>` elements are dropped with their contents. Block tags (`p`, `div`, `br`, `li`, headings, table cells…) become one space so words don't run together; inline tags vanish. A pattern match, not a parser: sanitize markup you render with DOMPurify.

```ts
stripHtmlTagsFromString(value: string | null | undefined): string
```

Example:

```ts
stripHtmlTagsFromString("<p>Hello</p>"); // "Hello"
```

### `stripToAlphanumeric`

Reduces a string to lowercase ASCII letters and digits, for use as a comparison key.

Lossy on purpose — "O'Brien", "obrien" and "O Brien" all collapse to the same key, so they compare equal. ASCII only: any other letter is dropped ("café" → "caf"), so never use it on non-English text or store the result as the value.

```ts
stripToAlphanumeric(value: string | null | undefined): string
```

Example:

```ts
stripToAlphanumeric("O'Brien-Smith"); // "obriensmith"
```

### `truncateString`

Shortens a string to at most `maxLength` characters, ellipsis included, never splitting an emoji or accented letter.

Length is `String.length` (UTF-16 units), so the result fits a field limit; the cut falls before any character that would cross it. A negative, `NaN` or infinite `maxLength` truncates nothing. `ellipsis` defaults to "…" (`null` reads as the default; `""` adds none).

```ts
truncateString(value: string | null | undefined, maxLength: number, options: TruncateStringOptions | null = {}): string
```

Its options, `TruncateStringOptions`:

| Option     | Type                        | Description                                                                      |
| ---------- | --------------------------- | -------------------------------------------------------------------------------- |
| `ellipsis` | `string \| null` (optional) | Counts toward `maxLength`. Defaults to "…"; `null` is the default, "" adds none. |

Examples:

```ts
truncateString("This is a long string", 10); // "This is a…"
truncateString("This is a long string", 12, { ellipsis: "..." }); // "This is a..."
```

## Types

### `PluralForms`

| Property | Type                | Description                                                                      |
| -------- | ------------------- | -------------------------------------------------------------------------------- |
| `zero`   | `string` (optional) | The form for the locale's "zero" category, such as 0 in Arabic or Welsh.         |
| `one`    | `string` (optional) | The form for the locale's "one" category: 1 in English, 1, 21 and 31 in Russian. |
| `two`    | `string` (optional) | The form for the locale's "two" category, such as 2 in Arabic or Welsh.          |
| `few`    | `string` (optional) | The form for the locale's "few" category, such as 2–4 in Polish.                 |
| `many`   | `string` (optional) | The form for the locale's "many" category, such as 5–21 in Polish.               |
| `other`  | `string`            | The form for every count no other category covers; a `#` in it marks the number. |
