/**
 * A file field from submitted `FormData`, or `undefined` when none was chosen. Browsers
 * submit an untouched file input as an empty `File` with no name, which this reads as
 * absent; a real zero-byte file keeps its name and is returned. A text value under the
 * name is not a file and returns `undefined`.
 *
 * @example getFormDataFile(formData, "avatar")?.size // 48213 or undefined
 */
export function getFormDataFile(formData: FormData, name: string): File | undefined {
  const value = formData?.get?.(name);
  if (typeof File === "undefined" || !(value instanceof File)) return undefined;
  return value.size === 0 && value.name === "" ? undefined : value;
}
