# `validation`

[← All modules](README.md)

Form-grade validators for text, numbers, emails, URLs, passwords and files that return `{ valid, message }`, with copy you can replace. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const result = validateEmail("ada@"); // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }
const results = validateFiles(files, (file) =>
  validateImageFile(file, { allowedTypes: MY_TYPES }),
);
if (hasValidationErrors(results)) show(results);
```

## Functions

[`hasValidationErrors`](#hasvalidationerrors) · [`validateDocumentFile`](#validatedocumentfile) · [`validateEmail`](#validateemail) · [`validateFiles`](#validatefiles) · [`validateFileSize`](#validatefilesize) · [`validateFileType`](#validatefiletype) · [`validateImageFile`](#validateimagefile) · [`validateNumberRange`](#validatenumberrange) · [`validatePassword`](#validatepassword) · [`validatePdfFile`](#validatepdffile) · [`validateRequired`](#validaterequired) · [`validateStringLength`](#validatestringlength) · [`validateUrl`](#validateurl) · [`validateVideoFile`](#validatevideofile)

### `hasValidationErrors`

Checks whether any result in a list of validation results is invalid; a `null` list, and `null` entries in it, count as no errors.

```ts
hasValidationErrors(results: ReadonlyArray<ValidationResult | null | undefined> | null | undefined): boolean
```

Example:

```ts
hasValidationErrors([{ valid: true }, { valid: false, message: "Name is required" }]); // true
```

### `validateDocumentFile`

Validates a file's MIME type against `allowedTypes`, defaulting to Word and PDF (`DEFAULT_DOCUMENT_TYPES`), as `validateFileType` does — "Select a file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). The type is client-declared, so on a server also check the file's bytes. `messages` replaces the English copy (`DEFAULT_FILE_TYPE_MESSAGES`).

```ts
validateDocumentFile(file: File | null | undefined, options: ValidateDocumentFileOptions = {}): ValidationResult
```

Its options, `ValidateDocumentFileOptions`:

| Option         | Type                                           | Description                                                                    |
| -------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| `allowedTypes` | `readonly string[]` (optional)                 | Matched exactly against `file.type`; defaults to `DEFAULT_DOCUMENT_TYPES`.     |
| `typeLabels`   | `Readonly<Record<string, string>>` (optional)  | Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. |
| `messages`     | `Partial<ValidateFileTypeMessages>` (optional) | Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy.  |

Example:

```ts
validateDocumentFile(new File([], "cv.pdf", { type: "application/pdf" })); // { valid: true }
```

### `validateEmail`

Format-level email check — `something@something.tld`, at most 254 characters. Deliberately loose: the only real validation of an email address is sending mail to it. `messages` replaces the English copy (`DEFAULT_EMAIL_MESSAGES`).

```ts
validateEmail(email: string | null | undefined, options: ValidateEmailOptions = {}): ValidationResult
```

Its options, `ValidateEmailOptions`:

| Option     | Type                                        | Description                                                               |
| ---------- | ------------------------------------------- | ------------------------------------------------------------------------- |
| `messages` | `Partial<ValidateEmailMessages>` (optional) | Replaces any of `DEFAULT_EMAIL_MESSAGES`; the rest keep the English copy. |

Example:

```ts
validateEmail("ada@"); // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }
```

### `validateFiles`

Runs one validator over a list of files, returning a result per file in the same order; a `null` list reads as `[]`.

```ts
validateFiles(files: readonly File[] | null | undefined, validator: (file: File) => ValidationResult): ValidationResult[]
```

Example:

```ts
validateFiles([new File([], "a.png", { type: "image/png" })], validateImageFile); // [{ valid: true }]
```

### `validateFileSize`

Validates that a file is no larger than `maxSizeBytes` bytes. `0` allows only empty files, and a missing or invalid limit (`NaN`, negative) fails every file rather than none. A `null` file reads as empty, so pair it with `validateRequired` when the file is mandatory. The default copy gives the limit in the unit it fits ("1000 B", "5 MB"); `messages` replaces it.

```ts
validateFileSize(file: File | null | undefined, options: ValidateFileSizeOptions): ValidationResult
```

Its options, `ValidateFileSizeOptions`:

| Option         | Type                                           | Description                                                                   |
| -------------- | ---------------------------------------------- | ----------------------------------------------------------------------------- |
| `maxSizeBytes` | `number`                                       | In bytes, inclusive; unset, `NaN` or negative fails every file.               |
| `messages`     | `Partial<ValidateFileSizeMessages>` (optional) | Replaces any of `DEFAULT_FILE_SIZE_MESSAGES`; the rest keep the English copy. |

Example:

```ts
validateFileSize(new File(["hello"], "a.txt"), { maxSizeBytes: 1024 }); // { valid: true }
```

### `validateFileType`

Validates a file's MIME type against `allowedTypes`; a missing file gives "Select a file" and a `null` list allows nothing. The default copy names types as people know them ("PDF", "Word"), extended or overridden by `typeLabels`, else the MIME type, each wrapped in FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place. The type is client-declared, so on a server also check the file's bytes. `messages` replaces `DEFAULT_FILE_TYPE_MESSAGES`.

```ts
validateFileType(file: File | null | undefined, options: ValidateFileTypeOptions): ValidationResult
```

Its options, `ValidateFileTypeOptions`:

| Option         | Type                                           | Description                                                                    |
| -------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| `allowedTypes` | `readonly string[]`                            | Matched exactly against `file.type`; `null` or `[]` accepts nothing.           |
| `typeLabels`   | `Readonly<Record<string, string>>` (optional)  | Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. |
| `messages`     | `Partial<ValidateFileTypeMessages>` (optional) | Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy.  |

Example:

```ts
validateFileType(null, { allowedTypes: ["image/png"] }); // { valid: false, message: "Select a file" }
```

### `validateImageFile`

Validates a file's MIME type against `allowedTypes`, defaulting to the web-safe image set (`DEFAULT_IMAGE_TYPES`: JPEG, PNG, WebP, GIF), as `validateFileType` does — "Select a file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). The type is client-declared, so on a server also check the file's bytes. `messages` replaces the English copy (`DEFAULT_FILE_TYPE_MESSAGES`).

```ts
validateImageFile(file: File | null | undefined, options: ValidateImageFileOptions = {}): ValidationResult
```

Its options, `ValidateImageFileOptions`:

| Option         | Type                                           | Description                                                                    |
| -------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| `allowedTypes` | `readonly string[]` (optional)                 | Matched exactly against `file.type`; defaults to `DEFAULT_IMAGE_TYPES`.        |
| `typeLabels`   | `Readonly<Record<string, string>>` (optional)  | Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. |
| `messages`     | `Partial<ValidateFileTypeMessages>` (optional) | Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy.  |

Example:

```ts
validateImageFile(new File([], "a.png", { type: "image/png" })); // { valid: true }
```

### `validateNumberRange`

Validates that a number is within `min` and `max`, inclusive; `NaN` and infinities (a failed `Number("abc")`) are invalid. A missing bound is unbounded and a `NaN` one fails every value. The default copy names the whole range with en-US digits ("1,000,000"), wraps `fieldName` in FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place, and `messages` replaces it.

```ts
validateNumberRange(value: number | null | undefined, options: ValidateNumberRangeOptions = {}): ValidationResult
```

Its options, `ValidateNumberRangeOptions`:

| Option      | Type                                              | Description                                                                      |
| ----------- | ------------------------------------------------- | -------------------------------------------------------------------------------- |
| `min`       | `number` (optional)                               | Inclusive; unset means no lower bound, and `NaN` fails every value.              |
| `max`       | `number` (optional)                               | Inclusive; unset means no upper bound, and `NaN` fails every value.              |
| `fieldName` | `string` (optional)                               | Names the field in messages; message functions get `""` when unset or blank.     |
| `messages`  | `Partial<ValidateNumberRangeMessages>` (optional) | Replaces any of `DEFAULT_NUMBER_RANGE_MESSAGES`; the rest keep the English copy. |

Example:

```ts
validateNumberRange(12, { min: 1, max: 10 }); // { valid: false, message: "Enter a number between 1 and 10" }
```

### `validatePassword`

Password rules, each toggleable, returning every failed rule in `messages` so a form can show the full checklist; `message` is the first. `minLength` (8) counts user-perceived characters like `validateStringLength`, and a `NaN` one fails. Letter and number checks are Unicode-aware (`É`, `٣`), any other character (`-`, space, `£`) is special, and `null` reads as `""`. `options.messages` replaces the English copy (`DEFAULT_PASSWORD_MESSAGES`).

```ts
validatePassword(password: string | null | undefined, options: ValidatePasswordOptions = {}): ValidationResult & { messages: string[] }
```

Its options, `ValidatePasswordOptions`:

| Option                | Type                                           | Description                                                                    |
| --------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| `minLength`           | `number` (optional)                            | In user-perceived characters; defaults to `8`, and `NaN` fails every password. |
| `requireUppercase`    | `boolean` (optional)                           | Requires an uppercase letter in any script (`A`, `É`); defaults to `true`.     |
| `requireLowercase`    | `boolean` (optional)                           | Requires a lowercase letter in any script (`a`, `é`); defaults to `true`.      |
| `requireNumbers`      | `boolean` (optional)                           | Requires a number in any script (`3`, `٣`); defaults to `true`.                |
| `requireSpecialChars` | `boolean` (optional)                           | Requires any non-letter, non-number (`-`, space, `£`); defaults to `false`.    |
| `messages`            | `Partial<ValidatePasswordMessages>` (optional) | Replaces any of `DEFAULT_PASSWORD_MESSAGES`; the rest keep the English copy.   |

Example:

```ts
validatePassword("Password123"); // { valid: true, message: undefined, messages: [] }
```

### `validatePdfFile`

Validates that a file's MIME type is `application/pdf`, as `validateFileType` does — "Select a file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). The type is client-declared, so on a server also check the file's bytes. `messages` replaces the English copy (`DEFAULT_FILE_TYPE_MESSAGES`).

```ts
validatePdfFile(file: File | null | undefined, options: ValidatePdfFileOptions = {}): ValidationResult
```

Its options, `ValidatePdfFileOptions`:

| Option       | Type                                           | Description                                                                    |
| ------------ | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| `typeLabels` | `Readonly<Record<string, string>>` (optional)  | Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. |
| `messages`   | `Partial<ValidateFileTypeMessages>` (optional) | Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy.  |

Example:

```ts
validatePdfFile(new File([], "cv.pdf", { type: "application/pdf" })); // { valid: true }
```

### `validateRequired`

Non-empty check across the shapes a form produces: `undefined`, `null`, a whitespace-only string and an empty array all fail. `fieldName` names the field in the message ("Complete this field" without one), and `messages` replaces `DEFAULT_REQUIRED_MESSAGES`. The default copy wraps `fieldName` in FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place.

```ts
validateRequired(value: unknown, options: ValidateRequiredOptions = {}): ValidationResult
```

Its options, `ValidateRequiredOptions`:

| Option      | Type                                           | Description                                                                  |
| ----------- | ---------------------------------------------- | ---------------------------------------------------------------------------- |
| `fieldName` | `string` (optional)                            | Names the field in messages; message functions get `""` when unset or blank. |
| `messages`  | `Partial<ValidateRequiredMessages>` (optional) | Replaces any of `DEFAULT_REQUIRED_MESSAGES`; the rest keep the English copy. |

Example:

```ts
validateRequired("  "); // { valid: false, message: "Complete this field" }
```

### `validateStringLength`

Validates that a string's length is within `minLength` and `maxLength`, inclusive, counting user-perceived characters (`"👍👍👍"` is 3); `null` reads as `""`. A missing bound is unbounded and a `NaN` one fails every value. `fieldName` names the field in the message, and `messages` replaces `DEFAULT_STRING_LENGTH_MESSAGES`. The default copy wraps `fieldName` in FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place.

```ts
validateStringLength(value: string | null | undefined, options: ValidateStringLengthOptions = {}): ValidationResult
```

Its options, `ValidateStringLengthOptions`:

| Option      | Type                                               | Description                                                                       |
| ----------- | -------------------------------------------------- | --------------------------------------------------------------------------------- |
| `minLength` | `number` (optional)                                | Inclusive, user-perceived characters; defaults to `0`, `NaN` fails every value.   |
| `maxLength` | `number` (optional)                                | Inclusive, user-perceived characters; unset is no limit, `NaN` fails every value. |
| `fieldName` | `string` (optional)                                | Names the field in messages; message functions get `""` when unset or blank.      |
| `messages`  | `Partial<ValidateStringLengthMessages>` (optional) | Replaces any of `DEFAULT_STRING_LENGTH_MESSAGES`; the rest keep the English copy. |

Example:

```ts
validateStringLength("Ada", { minLength: 5 }); // { valid: false, message: "Enter at least 5 characters" }
```

### `validateUrl`

Validates that a string is an absolute URL whose protocol is allowed — `http:` and `https:` unless `protocols` lists others — so a `javascript:`, `data:` or `file:` URL can't reach an `href`. `messages` replaces the English copy (`DEFAULT_URL_MESSAGES`).

```ts
validateUrl(url: string | null | undefined, options: ValidateUrlOptions = {}): ValidationResult
```

Its options, `ValidateUrlOptions`:

| Option      | Type                                      | Description                                                             |
| ----------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| `protocols` | `readonly string[]` (optional)            | Case-insensitive, colon optional; defaults to `http:` and `https:`.     |
| `messages`  | `Partial<ValidateUrlMessages>` (optional) | Replaces any of `DEFAULT_URL_MESSAGES`; the rest keep the English copy. |

Example:

```ts
validateUrl("javascript:alert(1)"); // { valid: false, message: "Enter a web address that starts with http:// or https://" }
```

### `validateVideoFile`

Validates a video's MIME type against `allowedTypes` (`DEFAULT_VIDEO_TYPES`) as `validateFileType` does ("Select a file" when missing; types named by `typeLabels`, wrapped in FSI/PDI) and, given `maxSizeBytes`, its size as `validateFileSize` does (`NaN` fails every file). The type is client-declared, so on a server also check the file's bytes. `messages` replaces `DEFAULT_VIDEO_FILE_MESSAGES`.

```ts
validateVideoFile(file: File | null | undefined, options: ValidateVideoFileOptions = {}): ValidationResult
```

Its options, `ValidateVideoFileOptions`:

| Option         | Type                                            | Description                                                                     |
| -------------- | ----------------------------------------------- | ------------------------------------------------------------------------------- |
| `allowedTypes` | `readonly string[]` (optional)                  | Matched exactly against `file.type`; defaults to `DEFAULT_VIDEO_TYPES`.         |
| `maxSizeBytes` | `number` (optional)                             | In bytes, inclusive; unset skips the check, `NaN` or negative fails every file. |
| `typeLabels`   | `Readonly<Record<string, string>>` (optional)   | Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`.  |
| `messages`     | `Partial<ValidateVideoFileMessages>` (optional) | Replaces any of `DEFAULT_VIDEO_FILE_MESSAGES`; the rest keep the English copy.  |

Example:

```ts
validateVideoFile(new File([], "a.mp4", { type: "video/mp4" }), {
  maxSizeBytes: 50_000_000,
}); // { valid: true }
```

## Constants

### `DEFAULT_DOCUMENT_TYPES`

Word and PDF; pass your product's own list to change the policy.

```ts
const DEFAULT_DOCUMENT_TYPES: readonly [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
```

### `DEFAULT_EMAIL_MESSAGES`

The English messages `validateEmail` returns; pass `messages` to replace any of them.

```ts
const DEFAULT_EMAIL_MESSAGES: Readonly<ValidateEmailMessages>;
```

### `DEFAULT_FILE_SIZE_MESSAGES`

The English messages the file-size validators return; `maxSizeBytes` may be `NaN` when unset.

```ts
const DEFAULT_FILE_SIZE_MESSAGES: Readonly<ValidateFileSizeMessages>;
```

### `DEFAULT_FILE_TYPE_LABELS`

The names people know file types by, keyed by MIME type; `typeLabels` adds or overrides entries.

```ts
const DEFAULT_FILE_TYPE_LABELS: Readonly<Record<string, string>>;
```

### `DEFAULT_FILE_TYPE_MESSAGES`

The English messages the file-type validators return; labels arrive deduplicated.

```ts
const DEFAULT_FILE_TYPE_MESSAGES: Readonly<ValidateFileTypeMessages>;
```

### `DEFAULT_IMAGE_TYPES`

The web-safe default; pass your product's own policy to narrow or widen it.

```ts
const DEFAULT_IMAGE_TYPES: readonly [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
```

### `DEFAULT_NUMBER_RANGE_MESSAGES`

The English messages `validateNumberRange` returns; `fieldName` arrives as `""` when none was given.

```ts
const DEFAULT_NUMBER_RANGE_MESSAGES: Readonly<ValidateNumberRangeMessages>;
```

### `DEFAULT_PASSWORD_MESSAGES`

The English messages `validatePassword` returns; pass `messages` to replace any of them.

```ts
const DEFAULT_PASSWORD_MESSAGES: Readonly<ValidatePasswordMessages>;
```

### `DEFAULT_REQUIRED_MESSAGES`

The English messages `validateRequired` returns; `fieldName` arrives as `""` when none was given.

```ts
const DEFAULT_REQUIRED_MESSAGES: Readonly<ValidateRequiredMessages>;
```

### `DEFAULT_STRING_LENGTH_MESSAGES`

The English messages `validateStringLength` returns; `fieldName` arrives as `""` when none was given.

```ts
const DEFAULT_STRING_LENGTH_MESSAGES: Readonly<ValidateStringLengthMessages>;
```

### `DEFAULT_URL_MESSAGES`

The English messages `validateUrl` returns; `protocols` arrive normalized (`"https:"`).

```ts
const DEFAULT_URL_MESSAGES: Readonly<ValidateUrlMessages>;
```

### `DEFAULT_VIDEO_FILE_MESSAGES`

The English messages `validateVideoFile` returns; pass `messages` to replace any of them.

```ts
const DEFAULT_VIDEO_FILE_MESSAGES: Readonly<ValidateVideoFileMessages>;
```

### `DEFAULT_VIDEO_TYPES`

The web-common defaults (MP4, WebM, Ogg, QuickTime); pass your own list to change the policy.

```ts
const DEFAULT_VIDEO_TYPES: readonly [
  "video/mp4",
  "video/webm",
  "video/ogg",
  "video/quicktime",
];
```

## Types

### `ValidateEmailMessages`

| Property        | Type     | Description                                                                     |
| --------------- | -------- | ------------------------------------------------------------------------------- |
| `required`      | `string` | Returned when the value is missing, empty or whitespace only.                   |
| `invalidFormat` | `string` | Returned when the value isn't like `name@domain.tld` or is over 254 characters. |

### `ValidateFileSizeMessages`

| Property   | Type                                                             | Description                                                                                                                                     |
| ---------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `tooLarge` | `ValidationMessage<{ sizeBytes: number; maxSizeBytes: number }>` | Returned when the file is over `maxSizeBytes` or the limit is invalid; receives `{ sizeBytes, maxSizeBytes }`, `maxSizeBytes` `NaN` when unset. |

### `ValidateFileTypeMessages`

| Property      | Type                                 | Description                                                                                                                             |
| ------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `required`    | `string`                             | Returned when no file is given.                                                                                                         |
| `invalidType` | `ValidationMessage<FileTypeDetails>` | Returned when the type isn't allowed; receives `{ fileType, fileTypeLabel, allowedTypes, allowedTypeLabels }`, the labels deduplicated. |

### `ValidateNumberRangeMessages`

| Property    | Type                                    | Description                                                                                                              |
| ----------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `notNumber` | `ValidationMessage<NumberRangeDetails>` | Returned unless the value is a finite number; receives `{ fieldName, min, max }`.                                        |
| `tooSmall`  | `ValidationMessage<NumberRangeDetails>` | Returned when the value is below `min`; receives `{ fieldName, min, max }`, an unset bound as `-Infinity` or `Infinity`. |
| `tooLarge`  | `ValidationMessage<NumberRangeDetails>` | Returned when the value is above `max`; receives `{ fieldName, min, max }`, an unset bound as `-Infinity` or `Infinity`. |

### `ValidatePasswordMessages`

| Property                  | Type                                       | Description                                                                       |
| ------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------- |
| `tooShort`                | `ValidationMessage<{ minLength: number }>` | Returned when the password is shorter than `minLength`; receives `{ minLength }`. |
| `missingUppercase`        | `string`                                   | Returned when `requireUppercase` is on and the password has no uppercase letter.  |
| `missingLowercase`        | `string`                                   | Returned when `requireLowercase` is on and the password has no lowercase letter.  |
| `missingNumber`           | `string`                                   | Returned when `requireNumbers` is on and the password has no number.              |
| `missingSpecialCharacter` | `string`                                   | Returned when `requireSpecialChars` is on and only letters and numbers are used.  |

### `ValidateRequiredMessages`

| Property   | Type                                       | Description                                                                     |
| ---------- | ------------------------------------------ | ------------------------------------------------------------------------------- |
| `required` | `ValidationMessage<{ fieldName: string }>` | Returned for `null`, `undefined`, blank text or `[]`; receives `{ fieldName }`. |

### `ValidateStringLengthMessages`

| Property   | Type                                     | Description                                                                                                                             |
| ---------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `tooShort` | `ValidationMessage<StringLengthDetails>` | Returned when the text is shorter than `minLength`; receives `{ fieldName, minLength, maxLength }`, an unset `maxLength` as `Infinity`. |
| `tooLong`  | `ValidationMessage<StringLengthDetails>` | Returned when the text is longer than `maxLength`; receives `{ fieldName, minLength, maxLength }`, an unset `maxLength` as `Infinity`.  |

### `ValidateUrlMessages`

| Property             | Type                            | Description                                                                    |
| -------------------- | ------------------------------- | ------------------------------------------------------------------------------ |
| `invalidFormat`      | `ValidationMessage<UrlDetails>` | Returned when it isn't an absolute URL; receives normalized `{ protocols }`.   |
| `disallowedProtocol` | `ValidationMessage<UrlDetails>` | Returned when the protocol isn't allowed; receives normalized `{ protocols }`. |

### `ValidateVideoFileMessages`

| Property      | Type                                                             | Description                                                                                                                                     |
| ------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `required`    | `string`                                                         | Returned when no file is given.                                                                                                                 |
| `invalidType` | `ValidationMessage<FileTypeDetails>`                             | Returned when the type isn't allowed; receives `{ fileType, fileTypeLabel, allowedTypes, allowedTypeLabels }`, the labels deduplicated.         |
| `tooLarge`    | `ValidationMessage<{ sizeBytes: number; maxSizeBytes: number }>` | Returned when the file is over `maxSizeBytes` or the limit is invalid; receives `{ sizeBytes, maxSizeBytes }`, `maxSizeBytes` `NaN` when unset. |

### `ValidationMessage`

A validator message: fixed text, or a function that builds it from the values the check compared (`({ minLength }) => …`).

```ts
type ValidationMessage = string | ((details: TDetails) => string);
```

### `ValidationResult`

The one shape every validator returns: `valid`, and a `message` when it is not.

| Property  | Type                | Description                                                              |
| --------- | ------------------- | ------------------------------------------------------------------------ |
| `valid`   | `boolean`           |                                                                          |
| `message` | `string` (optional) | Why the value failed, ready to show; `undefined` when `valid` is `true`. |
