# `url`

[← All modules](README.md)

Build query strings, share and Open Graph image URLs, join URL paths, and keep redirects on your own site. Import from `@timonwa/app-utilities`.

A typical use:

```ts
router.push(getSafeRedirectPath(searchParams.get("redirect"), "/")); // open-redirect safe
getOgImageUrl({ siteUrl, title: post.title }); // cover image or generated OG endpoint
fetch(
  joinUrlPath(apiBase, "/users") +
    buildQueryString({ page, tag: tags }, { prefix: true }),
);
```

## Functions

[`buildQueryString`](#buildquerystring) · [`buildShareUrl`](#buildshareurl) · [`getOgImageUrl`](#getogimageurl) · [`getSafeRedirectPath`](#getsaferedirectpath) · [`isExternalUrl`](#isexternalurl) · [`isHttpUrl`](#ishttpurl) · [`joinUrlPath`](#joinurlpath)

### `buildQueryString`

A URL query string from a plain object: `undefined`, `null`, `NaN`, infinities and invalid dates skipped, arrays as repeated keys, dates as ISO strings. Encoded by `URLSearchParams`, so a space is `+`. `prefix: true` adds "?" when non-empty; `omitEmptyStrings: true` drops "" too.

```ts
buildQueryString(params: QueryParams | null | undefined, options?: BuildQueryStringOptions | null): string
```

Its options, `BuildQueryStringOptions`:

| Option             | Type                 | Description                                                                     |
| ------------------ | -------------------- | ------------------------------------------------------------------------------- |
| `prefix`           | `boolean` (optional) | Adds "?" before a non-empty result. Defaults to false.                          |
| `omitEmptyStrings` | `boolean` (optional) | Drops "" values too; null, undefined, NaN and invalid dates are always dropped. |

Example:

```ts
buildQueryString({ q: "tea cups", page: 2, tag: ["a", "b"], sort: undefined }); // "q=tea+cups&page=2&tag=a&tag=b"
```

### `buildShareUrl`

The link that opens a platform's share screen for a URL, every value `encodeURIComponent`-encoded. WhatsApp gets the text and URL in one field; email puts the text in the subject. Facebook and LinkedIn ignore `text` and read the page's Open Graph tags. `""` for an unknown platform or `null` options.

```ts
buildShareUrl(options: BuildShareUrlOptions | null | undefined): string
```

Its options, `BuildShareUrlOptions`:

| Option     | Type                | Description                                                                                                        |
| ---------- | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `platform` | `SharePlatform`     | An unknown platform gives "".                                                                                      |
| `url`      | `string`            | Facebook and LinkedIn read the title and image from its Open Graph tags.                                           |
| `text`     | `string` (optional) | Trimmed. The subject for email, the title for Reddit, before the URL on WhatsApp; Facebook and LinkedIn ignore it. |

Example:

```ts
buildShareUrl({ platform: "x", url: "https://example.com/post", text: "Read this" }); // "https://x.com/intent/tweet?text=Read%20this&url=https%3A%2F%2Fexample.com%2Fpost"
```

### `getOgImageUrl`

The Open Graph image URL for a page: `coverImage` when set, otherwise `siteUrl` joined to the image endpoint (`path`, default `/api/og`) with `title` and `subtitle` as query params. `siteUrl` may end in a slash; `null` options are `""`.

```ts
getOgImageUrl(options: GetOgImageUrlOptions | null | undefined): string
```

Its options, `GetOgImageUrlOptions`:

| Option       | Type                        | Description                                                        |
| ------------ | --------------------------- | ------------------------------------------------------------------ |
| `path`       | `string` (optional)         | The image endpoint, joined to `siteUrl`. Defaults to "/api/og".    |
| `siteUrl`    | `string`                    | An origin such as "https://example.com"; a trailing slash is fine. |
| `title`      | `string` (optional)         | Sent as the `title` query param; left out when empty.              |
| `subtitle`   | `string` (optional)         | Sent as the `subtitle` query param; left out when empty.           |
| `coverImage` | `string \| null` (optional) | Returned as it is in place of the generated URL when set.          |

Example:

```ts
getOgImageUrl({ siteUrl: "https://example.com", title: "Privacy" }); // "https://example.com/api/og?title=Privacy"
```

### `getSafeRedirectPath`

Validates a `?redirect=...` value before sending the user to it, returning it unchanged when it is a same-origin path and `fallback` otherwise. Rejects `//evil.com`, `/\evil.com`, a scheme, percent-encoded variants (`/%2F%2Fevil.com`) and dot segments that resolve to `//evil.com` (`/.//evil.com`), checking the raw and decoded value; colons later in the path or query (`/time/12:30`) are fine.

```ts
getSafeRedirectPath(redirect: string | null | undefined, fallback: string): string
```

Example:

```ts
getSafeRedirectPath("/account", "/"); // "/account"
```

### `isExternalUrl`

Whether a link leaves the given origin. `https://other.com`, protocol-relative `//other.com`, `mailto:` and `tel:` are external; `/about`, `#top`, `?q=1` and same-origin absolute URLs are not. A subdomain is a different origin. `false` when either argument cannot be parsed.

```ts
isExternalUrl(href: string | null | undefined, origin: string | null | undefined): boolean
```

Example:

```ts
isExternalUrl("https://github.com/timonwa", "https://timonwa.com"); // true
```

### `isHttpUrl`

Whether a string is an absolute `http:` or `https:` URL, judged by the WHATWG URL parser — not `startsWith("http")`, which also passes "httpfoo". Check user-supplied links with it before rendering them: `javascript:` and `data:` URLs fail.

```ts
isHttpUrl(value: string | null | undefined): boolean
```

Example:

```ts
isHttpUrl("https://example.com/a?b=1"); // true
```

### `joinUrlPath`

Joins a base URL and path segments with exactly one `/` between each, whatever slashes they arrive with. `new URL(path, base)` is the wrong tool here: a leading `/` replaces the base's own path, so ".../v1" + "/users" loses the "/v1". Empty segments are skipped, a trailing slash on the last segment is kept, and nothing is encoded.

```ts
joinUrlPath(base: string | null | undefined, ...segments: ReadonlyArray<string | null | undefined>): string
```

Example:

```ts
joinUrlPath("https://api.example.com/v1/", "/users/", "42"); // "https://api.example.com/v1/users/42"
```

## Types

### `QueryParams`

```ts
type QueryParams = Readonly<
  Record<string, QueryValue | readonly QueryValue[] | null | undefined>
>;
```

### `QueryValue`

```ts
type QueryValue = string | number | boolean | bigint | Date;
```

### `SharePlatform`

```ts
type SharePlatform =
  "x" | "facebook" | "linkedin" | "whatsapp" | "telegram" | "reddit" | "email";
```
