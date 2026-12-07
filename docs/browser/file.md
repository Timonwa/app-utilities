# `browser/file`

[← All modules](../README.md)

Save a `Blob` as a file through the browser's download flow. Import from `@timonwa/app-utilities/browser`.

A typical use:

```ts
downloadBlobAsFile(new Blob([csv], { type: "text/csv;charset=utf-8" }), "orders.csv");
```

## Functions

[`downloadBlobAsFile`](#downloadblobasfile)

### `downloadBlobAsFile`

Saves a Blob as a file through the browser's download flow, for CSV exports and generated images. Returns `false` instead of throwing outside a browser, before `document.body` exists or for a missing Blob; an empty or missing file name becomes "download".

```ts
downloadBlobAsFile(blob: Blob | null | undefined, fileName: string | null | undefined): boolean
```

Example:

```ts
downloadBlobAsFile(new Blob(["id,total\n1,9.99"], { type: "text/csv" }), "orders.csv"); // true; saves orders.csv
```
