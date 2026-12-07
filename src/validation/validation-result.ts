/** The one shape every validator returns: `valid`, and a `message` when it is not. */
export interface ValidationResult {
  valid: boolean;
  message?: string;
}
