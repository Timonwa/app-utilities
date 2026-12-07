import { readIsoString } from "./_shared.js";
import { formatDateToRelativeShort } from "./format-date-to-relative-short.js";

/**
 * Formats an ISO string as a short relative time like "5m ago"; a bare YYYY-MM-DD counts
 * from local midnight. `""` for a string that isn't ISO or `null`.
 *
 * @example formatISOToRelativeShort(new Date(Date.now() - 300_000).toISOString()) // "5m ago"
 */
export function formatISOToRelativeShort(isoString: string | null | undefined): string {
  return formatDateToRelativeShort(readIsoString(isoString));
}
