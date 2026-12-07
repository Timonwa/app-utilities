import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Unix milliseconds from any Firestore timestamp representation, with `0` for anything
 * unparseable or non-finite — a deliberate "very old" sentinel so sort and compare pipelines
 * never branch on null or see `NaN`. A callable `toMillis` is used when it returns a finite
 * number. When the real parse-or-null contract matters, use `parseFirestoreTimestampToDate`.
 *
 * @example getFirestoreTimestampSortMillis({ _seconds: 1705276800 }) // 1705276800000
 */
export function getFirestoreTimestampSortMillis(value: unknown): number {
  if (value !== null && typeof value === "object" && "toMillis" in value) {
    const millis: unknown =
      typeof value.toMillis === "function" ? value.toMillis() : undefined;
    if (typeof millis === "number" && Number.isFinite(millis)) return millis;
  }
  return parseFirestoreTimestampToDate(value)?.getTime() ?? 0;
}
