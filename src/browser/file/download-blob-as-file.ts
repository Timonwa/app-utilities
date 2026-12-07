// FileSaver.js's figure: revoking the object URL at once can cancel the download in Safari and Firefox.
const REVOKE_AFTER_MILLIS = 40_000;

/**
 * Saves a Blob as a file through the browser's download flow, for CSV exports and generated
 * images. Returns `false` instead of throwing outside a browser, before `document.body` exists or
 * for a missing Blob; an empty or missing file name becomes "download".
 *
 * @example downloadBlobAsFile(new Blob(["id,total\n1,9.99"], { type: "text/csv" }), "orders.csv") // true; saves orders.csv
 */
export function downloadBlobAsFile(
  blob: Blob | null | undefined,
  fileName: string | null | undefined,
): boolean {
  if (
    typeof document === "undefined" ||
    !document.body ||
    typeof URL === "undefined" ||
    typeof URL.createObjectURL !== "function" ||
    !(blob instanceof Blob)
  ) {
    return false;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = String(fileName ?? "").trim() || "download";
  link.rel = "noopener";
  link.style.display = "none";
  // Attached first: Firefox ignores clicks on links that are not in the document.
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_AFTER_MILLIS);
  return true;
}
