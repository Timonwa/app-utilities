export interface GetFormDataStringOptions {
  /** Defaults to `true`; with `false`, whitespace is kept and `"  "` is returned. */
  trim?: boolean;
}

/**
 * A text field from submitted `FormData`, trimmed, or `undefined` when it is missing,
 * blank or a file — browsers send `""` for every untouched input. Pass `trim: false` to
 * keep surrounding whitespace. A repeated field gives its first value.
 *
 * @example getFormDataString(new FormData(), "email") // undefined
 */
export function getFormDataString(
  formData: FormData | null | undefined,
  name: string,
  options: GetFormDataStringOptions = {},
): string | undefined {
  const value = formData?.get?.(name);
  if (typeof value !== "string") return undefined;
  const text = options?.trim === false ? value : value.trim();
  return text === "" ? undefined : text;
}
