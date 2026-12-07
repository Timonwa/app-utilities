import {
  DEFAULT_FILE_SIZE_MESSAGES,
  type ValidateFileSizeMessages,
  validateFileSize,
} from "./validate-file-size.js";
import {
  DEFAULT_FILE_TYPE_MESSAGES,
  type ValidateFileTypeMessages,
  validateFileType,
} from "./validate-file-type.js";
import type { ValidationResult } from "./validation-result.js";

/** The web-common defaults (MP4, WebM, Ogg, QuickTime); pass your own list to change the policy. */
export const DEFAULT_VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/ogg",
  "video/quicktime",
] as const;

export interface ValidateVideoFileMessages
  extends ValidateFileTypeMessages,
    ValidateFileSizeMessages {}

export interface ValidateVideoFileOptions {
  /** Matched exactly against `file.type`; defaults to `DEFAULT_VIDEO_TYPES`. */
  allowedTypes?: readonly string[];
  /** In bytes, inclusive; unset skips the check, `NaN` or negative fails every file. */
  maxSizeBytes?: number;
  /** Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. */
  typeLabels?: Readonly<Record<string, string>>;
  /** Replaces any of `DEFAULT_VIDEO_FILE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateVideoFileMessages>;
}

/** The English messages `validateVideoFile` returns; pass `messages` to replace any of them. */
export const DEFAULT_VIDEO_FILE_MESSAGES: Readonly<ValidateVideoFileMessages> = {
  ...DEFAULT_FILE_TYPE_MESSAGES,
  ...DEFAULT_FILE_SIZE_MESSAGES,
};

/**
 * Validates a video's MIME type against `allowedTypes` (`DEFAULT_VIDEO_TYPES`) as
 * `validateFileType` does ("Select a file" when missing; types named by `typeLabels`, wrapped in
 * FSI/PDI) and, given `maxSizeBytes`, its size as `validateFileSize` does (`NaN` fails every
 * file). The type is client-declared, so on a server also check the file's bytes. `messages`
 * replaces `DEFAULT_VIDEO_FILE_MESSAGES`.
 *
 * @example validateVideoFile(new File([], "a.mp4", { type: "video/mp4" }), { maxSizeBytes: 50_000_000 }) // { valid: true }
 */
export function validateVideoFile(
  file: File | null | undefined,
  options: ValidateVideoFileOptions = {},
): ValidationResult {
  const { allowedTypes, maxSizeBytes, typeLabels, messages } = options ?? {};

  const typeResult = validateFileType(file, {
    allowedTypes: allowedTypes ?? DEFAULT_VIDEO_TYPES,
    typeLabels,
    messages,
  });
  if (!typeResult.valid || maxSizeBytes == null) return typeResult;
  return validateFileSize(file, { maxSizeBytes, messages });
}
