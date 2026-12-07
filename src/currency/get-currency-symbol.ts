/**
 * The symbol a currency renders with — resolved from Intl, not a hand-kept map. The
 * locale matters: "USD" is "$" in en-US but "US$" in en-NG, which is Intl being right,
 * not wrong. The locale defaults to the runtime locale; pass one for server rendering.
 * Returns `""` for a code or locale Intl rejects.
 *
 * @example getCurrencySymbol("NGN", "en-NG") // "₦"
 * @example getCurrencySymbol("USD", "en-US") // "$"
 */
export function getCurrencySymbol(
  currency: string | null | undefined,
  locale?: string,
): string {
  if (!currency) return "";
  try {
    return (
      new Intl.NumberFormat(locale, { style: "currency", currency })
        .formatToParts(1)
        .find((part) => part.type === "currency")?.value ?? ""
    );
  } catch {
    return "";
  }
}
