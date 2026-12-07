import { formatDateWithIntl } from "./_shared.js";

export interface FormatDateToReadableDateTimeOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * A localized long date with the time — "January 15, 2024 at 3:30 PM" in en-US. `locale`
 * defaults to the runtime's, and the time zone is the runtime's local one unless you pass
 * `timeZone`. `""` for an invalid date, `null` or an unknown zone.
 *
 * @example formatDateToReadableDateTime(new Date(2024, 0, 15, 15, 30), { locale: "en-US" }) // "January 15, 2024 at 3:30 PM"
 */
export function formatDateToReadableDateTime(
  date: Date | null | undefined,
  options?: FormatDateToReadableDateTimeOptions,
): string {
  return formatDateWithIntl(date ?? null, options?.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: options?.timeZone ?? undefined,
  });
}
