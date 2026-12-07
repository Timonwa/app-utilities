import {
  invalid,
  isolateText,
  joinWithOr,
  resolveValidationMessage,
  valid,
} from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

type FileTypeDetails = {
  fileType: string;
  fileTypeLabel: string;
  allowedTypes: readonly string[];
  allowedTypeLabels: readonly string[];
};

export interface ValidateFileTypeMessages {
  /** Returned when no file is given. */
  required: string;
  /** Returned when the type isn't allowed; receives `{ fileType, fileTypeLabel,
   *  allowedTypes, allowedTypeLabels }`, the labels deduplicated. */
  invalidType: ValidationMessage<FileTypeDetails>;
}

export interface ValidateFileTypeOptions {
  /** Matched exactly against `file.type`; `null` or `[]` accepts nothing. */
  allowedTypes: readonly string[];
  /** Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. */
  typeLabels?: Readonly<Record<string, string>>;
  /** Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateFileTypeMessages>;
}

/** The names people know file types by, keyed by MIME type; `typeLabels` adds or overrides entries. */
export const DEFAULT_FILE_TYPE_LABELS: Readonly<Record<string, string>> = {
  "application/pdf": "PDF",
  "application/msword": "Word",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "Word",
  "application/vnd.ms-excel": "Excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "Excel",
  "application/vnd.ms-powerpoint": "PowerPoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    "PowerPoint",
  "application/vnd.oasis.opendocument.text": "ODT",
  "application/vnd.oasis.opendocument.spreadsheet": "ODS",
  "application/vnd.oasis.opendocument.presentation": "ODP",
  "application/rtf": "RTF",
  "application/json": "JSON",
  "application/zip": "ZIP",
  "text/csv": "CSV",
  "text/plain": "plain text",
  "image/jpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WebP",
  "image/gif": "GIF",
  "image/svg+xml": "SVG",
  "image/heic": "HEIC",
  "image/heif": "HEIF",
  "image/avif": "AVIF",
  "image/bmp": "BMP",
  "image/tiff": "TIFF",
  "video/mp4": "MP4",
  "video/webm": "WebM",
  "video/quicktime": "MOV",
  "video/ogg": "Ogg",
  "video/mpeg": "MPEG",
  "video/x-msvideo": "AVI",
  "audio/mpeg": "MP3",
  "audio/wav": "WAV",
};

/** The English messages the file-type validators return; labels arrive deduplicated. */
export const DEFAULT_FILE_TYPE_MESSAGES: Readonly<ValidateFileTypeMessages> = {
  required: "Select a file",
  invalidType: ({ fileTypeLabel, allowedTypeLabels }) => {
    if (allowedTypeLabels.length === 0) return "The selected file type is not allowed";
    // Naming the received type only helps when it is known and differs from every allowed one.
    const received =
      fileTypeLabel && !allowedTypeLabels.includes(fileTypeLabel)
        ? `, not ${isolateText(fileTypeLabel)}`
        : "";
    const allowed = joinWithOr(allowedTypeLabels.map(isolateText));
    return `The selected file must be in ${allowed} format${received}`;
  },
};

// Own keys only, so a `__proto__` or `constructor` file type can't read the prototype.
function readTypeLabel(
  type: string,
  typeLabels: Readonly<Record<string, string>> | null | undefined,
): string {
  for (const labels of [typeLabels, DEFAULT_FILE_TYPE_LABELS]) {
    if (!labels) continue;
    for (const key of [type, type.toLowerCase()]) {
      const label: unknown = Object.hasOwn(labels, key) ? labels[key] : undefined;
      if (typeof label === "string" && label.trim() !== "") return label;
    }
  }
  return type;
}

/**
 * Validates a file's MIME type against `allowedTypes`; a missing file gives "Select a file" and
 * a `null` list allows nothing. The default copy names types as people know them ("PDF",
 * "Word"), extended or overridden by `typeLabels`, else the MIME type, each wrapped in FSI/PDI
 * (U+2068/U+2069) so right-to-left text keeps its place. The type is client-declared, so on a
 * server also check the file's bytes. `messages` replaces `DEFAULT_FILE_TYPE_MESSAGES`.
 *
 * @example validateFileType(null, { allowedTypes: ["image/png"] }) // { valid: false, message: "Select a file" }
 */
export function validateFileType(
  file: File | null | undefined,
  options: ValidateFileTypeOptions,
): ValidationResult {
  const messages = options?.messages;
  if (!file) return invalid(messages?.required ?? DEFAULT_FILE_TYPE_MESSAGES.required);

  const fileType = String(file.type ?? "");
  const allowedTypes = options?.allowedTypes ?? [];
  if (allowedTypes.includes(fileType)) return valid();

  const typeLabels = options?.typeLabels;
  const details: FileTypeDetails = {
    fileType,
    fileTypeLabel: fileType ? readTypeLabel(fileType, typeLabels) : "",
    allowedTypes,
    allowedTypeLabels: [
      ...new Set(
        allowedTypes
          .map((type) => readTypeLabel(String(type ?? ""), typeLabels))
          .filter((label) => label !== ""),
      ),
    ],
  };
  return invalid(
    resolveValidationMessage(
      messages?.invalidType ?? DEFAULT_FILE_TYPE_MESSAGES.invalidType,
      details,
    ),
  );
}
