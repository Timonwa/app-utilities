import { generateRandomString } from "./generate-random-string.js";

/**
 * A reference combining the tail of an id with a random suffix — traceable to its owner
 * at a glance, unique enough not to collide. A `null` id reads as `""`.
 *
 * @example generateTransactionReference("user12345678") // "12345678-aB3dE9fG"
 */
export function generateTransactionReference(uid: string | null | undefined): string {
  return `${String(uid ?? "").slice(-8)}-${generateRandomString(8)}`;
}
