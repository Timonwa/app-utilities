import {
  createWithLocaleFallback,
  formatDateWithIntl,
  getZonedDateParts,
  isTimeZoneGiven,
  readIsoStringInTimeZone,
} from "./_shared.js";

export interface FormatIsoToOrdinalDateOptions {
  /** Omitted or English gives "22nd Jun, 2023"; another BCP 47 tag uses Intl's format.
   *  An invalid one falls back to the runtime's locale. */
  locale?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

const getDaySuffix = (day: number): string => {
  if (day >= 11 && day <= 13) return "th";
  const lastDigit = day % 10;
  switch (lastDigit) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
};

/**
 * An ISO string as an ordinal date — "22nd Jun, 2023" — for no `locale` or an English one;
 * any other locale gets Intl's day, short month and year ("22. Juni 2023" in de), and an
 * invalid one the runtime's. A bare YYYY-MM-DD is that calendar day; the day is the
 * runtime's local one, or `timeZone`'s when given, which also reads a string with no
 * offset. `""` for a string that isn't ISO, `null` or an unknown zone.
 *
 * @example formatIsoToOrdinalDate("2023-06-22") // "22nd Jun, 2023"
 */
export function formatIsoToOrdinalDate(
  isoString: string | null | undefined,
  options?: FormatIsoToOrdinalDateOptions | null,
): string {
  const timeZone = options?.timeZone;
  const date = readIsoStringInTimeZone(isoString, timeZone);
  if (!date) return "";
  const locale = options?.locale;
  if (locale !== undefined && locale !== null) {
    const formatter = createWithLocaleFallback(
      (attempt) =>
        new Intl.DateTimeFormat(attempt, {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: timeZone ?? undefined,
        }),
      locale,
    );
    if (!formatter) return "";
    // Resolved, so "en-GB", or an invalid locale on an English runtime, keeps the suffixes.
    if (!/^en(?:-|$)/i.test(formatter.resolvedOptions().locale))
      return formatter.format(date);
  }
  let day = date.getDate();
  let year = date.getFullYear();
  if (isTimeZoneGiven(timeZone)) {
    const parts = getZonedDateParts(date, timeZone);
    if (!parts) return "";
    ({ day, year } = parts);
  }
  const month = formatDateWithIntl(date, "en-US", {
    month: "short",
    timeZone: timeZone ?? undefined,
  });
  return `${day}${getDaySuffix(day)} ${month}, ${year}`;
}
