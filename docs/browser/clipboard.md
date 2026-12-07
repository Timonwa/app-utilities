# `browser/clipboard`

[← All modules](../README.md)

Copy text to and read text from the clipboard, resolving to a result rather than throwing. Import from `@timonwa/app-utilities/browser`.

A typical use:

```ts
const copied = await copyTextToClipboard(inviteCode);
setLabel(copied ? "Copied" : "Press ⌘C");
```

## Functions

[`copyTextToClipboard`](#copytexttoclipboard) · [`readTextFromClipboard`](#readtextfromclipboard)

### `copyTextToClipboard`

Copies text to the clipboard, resolving `true` on success and `false` if unsupported, denied, or not in a browser. `null` and `undefined` copy an empty string.

```ts
copyTextToClipboard(text: string | null | undefined): Promise<boolean>
```

Example:

```ts
const copied = await copyTextToClipboard("K3F7-9TXM"); // true
```

### `readTextFromClipboard`

Reads text from the clipboard, resolving `null` when the API is missing, permission is denied or it runs outside a browser. Most browsers prompt for permission, so call it from a user gesture.

```ts
readTextFromClipboard(): Promise<string | null>
```

Example:

```ts
const pasted = await readTextFromClipboard(); // "K3F7-9TXM", or null when denied
```
