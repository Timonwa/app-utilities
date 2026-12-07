/** The one shape every validator returns: `valid`, and a `message` when it is not. */
export interface ValidationResult {
  valid: boolean;
  /** Why the value failed, ready to show; `undefined` when `valid` is `true`. */
  message?: string;
}
