// FileSaver.js's figure: revoking the object URL at once can cancel the download in Safari and Firefox.
const REVOKE_AFTER_MILLIS = 40_000;

/**
 * Saves a Blob as a file through the browser's download flow, for CSV exports and
 * generated images. Returns `false` instead of throwing outside a browser or before
 * `document.body` exists, so a stray server-side call degrades. An empty file name
 * becomes "download".
 *
 * @example downloadBlobAsFile(new Blob([csv], { type: "text/csv;charset=utf-8" }), "orders.csv") // true
 */
export function downloadBlobAsFile(blob: Blob, fileName: string): boolean {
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
