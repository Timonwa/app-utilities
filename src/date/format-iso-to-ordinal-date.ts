import { formatDateWithIntl, readIsoString } from "./_shared.js";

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
 * An ISO string as an English ordinal date — "22nd Jun, 2023". A bare YYYY-MM-DD is that
 * calendar day in every time zone. `""` for a string that isn't ISO or `null`.
 *
 * @example formatISOToOrdinalDate("2023-06-22") // "22nd Jun, 2023"
 */
export function formatISOToOrdinalDate(isoString: string | null | undefined): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  const day = date.getDate();
  const month = formatDateWithIntl(date, "en-US", { month: "short" });
  return `${day}${getDaySuffix(day)} ${month}, ${date.getFullYear()}`;
}
