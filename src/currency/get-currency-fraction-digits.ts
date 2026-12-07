import { ISO_4217_MINOR_UNITS } from "./_shared.js";

/**
 * How many minor-unit digits a currency has, from ISO 4217 — 2 for NGN, USD and HUF, 0
 * for JPY, 3 for KWD and IQD. Read from the ISO table first because Intl reports display
 * digits (0 for HUF), not minor units; a code missing from the table falls back to Intl,
 * and an unknown or missing code to 2. The code is case-insensitive.
 *
 * @example getCurrencyFractionDigits("HUF") // 2
 */
export function getCurrencyFractionDigits(currency: string | null | undefined): number {
  const code = String(currency ?? "").toUpperCase();
  if (Object.hasOwn(ISO_4217_MINOR_UNITS, code)) return ISO_4217_MINOR_UNITS[code] ?? 2;
  try {
    return (
      new Intl.NumberFormat("en", { style: "currency", currency: code }).resolvedOptions()
        .maximumFractionDigits ?? 2
    );
  } catch {
    return 2;
  }
}
