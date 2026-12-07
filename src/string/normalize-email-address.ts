/**
 * The form to store and compare an email address in: trimmed, NFKC-normalized and lowercased, so `Ada@Example.com` and `ada@example.com` are one account.
 *
 * Invisible format characters (zero-width spaces, soft hyphens, BOMs) are removed and NFKC
 * folds full-width letters. Mainstream providers ignore the local part's case, though RFC
 * 5321 allows it. It does not validate (use `validateEmail`) and does not strip Gmail dots
 * or `+tags`, which are separate mailboxes at other providers.
 *
 * @example normalizeEmailAddress("  Ada.Lovelace@Example.COM ") // "ada.lovelace@example.com"
 */
export function normalizeEmailAddress(email: string | null | undefined): string {
  return String(email ?? "")
    .replace(/\p{Cf}/gu, "")
    .normalize("NFKC")
    .trim()
    .toLowerCase();
}
