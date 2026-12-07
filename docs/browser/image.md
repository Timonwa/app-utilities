# `browser/image`

[← All modules](../README.md)

Resize and re-encode an image file in the browser before you upload it. Import from `@timonwa/app-utilities/browser`.

A typical use:

```ts
const upload = await compressImage(file, { maxWidth: 1920, quality: 0.8 });
// never wider than 1920 px; without `type`, an unresized image that re-encodes larger comes back as the original
```

## Functions

[`compressImage`](#compressimage)

### `compressImage`

Resizes and re-encodes an image File in the browser, keeping its aspect ratio and EXIF orientation. PNG and WebP keep their format and the rest become JPEG at `quality` 0.8; GIF and SVG are left alone unless `type` is set. Type and extension follow what the browser encoded (PNG if it can't write `type`). With no `type` and no resize, a larger re-encode returns the original, metadata and all; caps that aren't positive numbers are ignored. A file the browser can't decode (HEIC in Chrome) comes back as is, as on a server.

```ts
compressImage(file: File, options?: CompressImageOptions | null): Promise<File>
```

Its options, `CompressImageOptions`:

| Option      | Type                |
| ----------- | ------------------- |
| `maxWidth`  | `number` (optional) |
| `maxHeight` | `number` (optional) |
| `quality`   | `number` (optional) |
| `type`      | `string` (optional) |

Example:

```ts
await compressImage(photo, { maxWidth: 1920 }); // a 4000x3000 photo.jpg comes back as a 1920x1440 photo.jpg
```
