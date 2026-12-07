# `cloudinary`

[← All modules](README.md)

Build and transform Cloudinary delivery URLs (resized, blurred, responsive srcsets) and read public ids back out of them. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const url = buildCloudinaryUrl({ cloudName, publicId, version });
<img src={buildCloudinaryResizedUrl(url, 1024)} srcSet={buildCloudinarySrcset(url)} sizes="(max-width: 768px) 100vw, 768px" />
```

## Functions

[`applyCloudinaryTransform`](#applycloudinarytransform) · [`buildCloudinaryBlurUrl`](#buildcloudinaryblururl) · [`buildCloudinaryPublicId`](#buildcloudinarypublicid) · [`buildCloudinaryResizedUrl`](#buildcloudinaryresizedurl) · [`buildCloudinarySrcset`](#buildcloudinarysrcset) · [`buildCloudinaryUrl`](#buildcloudinaryurl) · [`buildCloudinaryUrlVariants`](#buildcloudinaryurlvariants) · [`extractPublicIdFromCloudinaryUrl`](#extractpublicidfromcloudinaryurl) · [`isCloudinaryUrl`](#iscloudinaryurl)

### `applyCloudinaryTransform`

Inserts a transform into an `upload` or `fetch` delivery URL as its own step, after the chain already there but before a trailing `f_auto`/`q_auto`, which stay last; never inside a fetched remote URL. Returns the URL unchanged for an empty transform or a URL that can't take one: not Cloudinary, another delivery type, or signed (`s--…--`), whose signature an edit would break.

```ts
applyCloudinaryTransform(url: string | null | undefined, transform: string | null | undefined): string
```

Example:

```ts
applyCloudinaryTransform(
  "https://res.cloudinary.com/demo/image/upload/f_auto/q_auto/v1/a.jpg",
  "e_grayscale",
); // "https://res.cloudinary.com/demo/image/upload/e_grayscale/f_auto/q_auto/v1/a.jpg"
```

### `buildCloudinaryBlurUrl`

A tiny, heavily blurred version to show behind the real image while it loads: `c_limit,w_40/e_blur:1000/f_auto/q_auto:low` inserted like `applyCloudinaryTransform`, replacing an `f_auto`/`q_auto` the URL already ends with, apart or combined. Returns the URL unchanged when it can't take a transform.

```ts
buildCloudinaryBlurUrl(url: string | null | undefined): string
```

Example:

```ts
buildCloudinaryBlurUrl("https://res.cloudinary.com/demo/image/upload/v1/a.jpg"); // "https://res.cloudinary.com/demo/image/upload/c_limit,w_40/e_blur:1000/f_auto/q_auto:low/v1/a.jpg"
```

### `buildCloudinaryPublicId`

Joins path segments into a Cloudinary `public_id`, dropping empty, `null` and `undefined` segments and replacing the characters Cloudinary treats specially in a URL. The shape is the caller's decision; the escaping is not. `buildCloudinaryUrl` versions every id with a folder, so a `v2/` or `e_commerce/` folder reads back; fixed-folder mode rejects `v2` folders.

```ts
buildCloudinaryPublicId(segments: ReadonlyArray<string | number | null | undefined> | null | undefined): string
```

Examples:

```ts
buildCloudinaryPublicId(["events", "ev_1", "ph_2"]); // "events/ev_1/ph_2"
buildCloudinaryPublicId(["users", "a b?c"]); // "users/a-b-c"
```

### `buildCloudinaryResizedUrl`

The image at most `width` pixels wide, as `c_limit,w_<width>/f_auto/q_auto` inserted like `applyCloudinaryTransform`: `c_limit` never upscales, and `f_auto`/`q_auto` end the URL, replacing ones it already ends with, apart or combined (`f_auto,q_auto`). Pair it with a `srcset` for dense screens. Returns the URL unchanged for a width that isn't a positive whole number or a URL that can't take a transform.

```ts
buildCloudinaryResizedUrl(url: string | null | undefined, width: number): string
```

Example:

```ts
buildCloudinaryResizedUrl("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", 768); // "https://res.cloudinary.com/demo/image/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg"
```

### `buildCloudinarySrcset`

A `srcset` value with one `c_limit,w_<width>/f_auto/q_auto` candidate per width, in the order given; the `w` descriptor lets the browser pick for screen density, so no `dpr_auto`. A URL already cropped to a pixel width (`c_fill,w_300`) can't deliver more, so wider widths become one candidate at that width. Widths that aren't positive whole numbers are skipped; `""` for a URL that can't take a transform. Build it from the original URL, not a resized one.

```ts
buildCloudinarySrcset(url: string | null | undefined, widths: readonly number[] | null | undefined = DEFAULT_RESPONSIVE_WIDTHS): string
```

Example:

```ts
buildCloudinarySrcset("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", [480]); // "https://res.cloudinary.com/demo/image/upload/c_limit,w_480/f_auto/q_auto/v1/a.jpg 480w"
```

### `buildCloudinaryUrl`

Builds an `upload` delivery URL from the stored public id and version; omit `transform` for the original. `version` goes before the id as `v<digits>`; an id with a folder and no version gets `v1`, as Cloudinary's SDKs add, so a folder like `e_commerce/` isn't read as a transform. Whitespace, control characters, `?`, `#` and `\` in the id are percent-encoded. `""` for `null`, an empty id, a non-digit version, or a cloud name not made of letters, digits, `-` and `_`.

```ts
buildCloudinaryUrl(options: BuildCloudinaryUrlOptions | null | undefined): string
```

Its options, `BuildCloudinaryUrlOptions`:

| Option      | Type                             | Description                                                                                             |
| ----------- | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `cloudName` | `string`                         | Letters, digits, "-" and "_", up to 128 characters; anything else gives "".                             |
| `publicId`  | `string`                         | Folders included, such as "blog-covers/post-42"; spaces, ?, # and \ are encoded.                        |
| `transform` | `string` (optional)              | A chain such as "c_limit,w_800/f_auto/q_auto"; omit it for the original.                                |
| `assetType` | `CloudinaryAssetType` (optional) | Defaults to "image".                                                                                    |
| `version`   | `string \| number` (optional)    | Digits only, written as `v<digits>`; anything else gives "". Without it, an id with a folder gets `v1`. |

Example:

```ts
buildCloudinaryUrl({
  cloudName: "demo",
  publicId: "blog-covers/post-42",
  version: 1712345678,
  transform: "c_limit,w_800/f_auto/q_auto",
}); // "https://res.cloudinary.com/demo/image/upload/c_limit,w_800/f_auto/q_auto/v1712345678/blog-covers/post-42"
```

### `buildCloudinaryUrlVariants`

Builds one URL per named transform from a single public id and version, keyed and typed by the `variants` map you pass. The names and transforms are yours; each URL is what `buildCloudinaryUrl` returns for that transform, so `""` when a part is empty or invalid. `null` options are `{}`.

```ts
buildCloudinaryUrlVariants<TVariants extends Readonly<Record<string, string>>>(options: BuildCloudinaryUrlVariantsOptions<TVariants> | null | undefined): Record<keyof TVariants, string>
```

Its options, `BuildCloudinaryUrlVariantsOptions`:

| Option      | Type                             | Description                                                                                             |
| ----------- | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `variants`  | `TVariants \| null \| undefined` | Transforms by name, such as `{ thumb: "c_fill,w_96" }`; you get one URL per name.                       |
| `cloudName` | `string`                         | Letters, digits, "-" and "_", up to 128 characters; anything else gives "".                             |
| `publicId`  | `string`                         | Folders included, such as "blog-covers/post-42"; spaces, ?, # and \ are encoded.                        |
| `assetType` | `CloudinaryAssetType` (optional) | Defaults to "image".                                                                                    |
| `version`   | `string \| number` (optional)    | Digits only, written as `v<digits>`; anything else gives "". Without it, an id with a folder gets `v1`. |

Example:

```ts
buildCloudinaryUrlVariants({
  cloudName: "demo",
  publicId: "a",
  version: 1,
  variants: { thumb: "c_fill,g_auto,w_96,h_96/f_auto/q_auto" },
}); // { thumb: "https://res.cloudinary.com/demo/image/upload/c_fill,g_auto,w_96,h_96/f_auto/q_auto/v1/a" }
```

### `extractPublicIdFromCloudinaryUrl`

Recovers the `public_id` from an `upload`, `private` or `authenticated` delivery URL, the inverse of `buildCloudinaryUrl`; `undefined` for `fetch` and other URLs. Everything after the first version (`v123`) is the id; without one, a signature and leading transformation components are skipped, so a version-less URL whose first folder reads as one (`e_commerce/`) loses it. Drops an image or video extension, keeps a `/raw/` one, and decodes only the escapes it encodes.

```ts
extractPublicIdFromCloudinaryUrl(url: string | null | undefined): string | undefined
```

Example:

```ts
extractPublicIdFromCloudinaryUrl(
  "https://res.cloudinary.com/demo/image/upload/c_limit,w_800/v1712345678/blog%20covers/post-42.jpg",
); // "blog covers/post-42"
```

### `isCloudinaryUrl`

Checks whether a URL is served from the Cloudinary delivery host (res.cloudinary.com) over `https:`, `http:` or a protocol-relative `//`. The hostname must match exactly, so `res.cloudinary.com.evil.example` and a URL that only mentions the host in its query are `false`, as are other relative and unparseable URLs.

```ts
isCloudinaryUrl(url: string | null | undefined): boolean
```

Example:

```ts
isCloudinaryUrl("https://res.cloudinary.com/demo/image/upload/a.jpg"); // true
```

## Constants

### `DEFAULT_RESPONSIVE_WIDTHS`

The widths `buildCloudinarySrcset` covers by default, phone to large desktop; top your own ladder at about twice the largest width the image renders at.

```ts
const DEFAULT_RESPONSIVE_WIDTHS: readonly [480, 768, 1024, 1280, 1600];
```

## Types

### `CloudinaryAssetType`

Cloudinary's asset types. `image` covers most delivery; `raw` is for files it does not transform, like a PDF served as-is.

```ts
type CloudinaryAssetType = "image" | "video" | "raw";
```
