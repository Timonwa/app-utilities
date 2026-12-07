import {
  formatDateWithIntl,
  getZonedDateParts,
  isTimeZoneGiven,
  readIsoStringInTimeZone,
} from "./_shared.js";

export interface FormatIsoToOrdinalDateOptions {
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
 * An ISO string as an English ordinal date — "22nd Jun, 2023"; English only by design. A
 * bare YYYY-MM-DD is that calendar day; the day is the runtime's local one, or
 * `timeZone`'s when given, which also reads a string with no offset. `""` for a string
 * that isn't ISO, `null` or an unknown zone.
 *
 * @example formatIsoToOrdinalDate("2023-06-22") // "22nd Jun, 2023"
 */
export function formatIsoToOrdinalDate(
  isoString: string | null | undefined,
  options?: FormatIsoToOrdinalDateOptions,
): string {
  const timeZone = options?.timeZone;
  const date = readIsoStringInTimeZone(isoString, timeZone);
  if (!date) return "";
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
