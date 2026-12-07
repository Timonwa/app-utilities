export interface CompressImageOptionsProps {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  type?: string;
}

/**
 * Compresses and/or resizes an image File on the client via the Canvas API, preserving aspect ratio.
 * Output is PNG for PNG input, otherwise JPEG at `quality` 0.8, unless `type` says otherwise.
 * Caps that aren't positive numbers are ignored. If nothing was resized and the re-encode came out
 * larger, it returns the original file; a resized image always comes back resized. Resolves with
 * the original file where `createImageBitmap` or `OffscreenCanvas` is missing, such as on a server.
 *
 * @example const upload = await compressImage(file, { maxWidth: 1920, quality: 0.8 });
 */
export async function compressImage(
  file: File,
  options: CompressImageOptionsProps = {},
): Promise<File> {
  if (typeof createImageBitmap !== "function" || typeof OffscreenCanvas !== "function") {
    return file;
  }

  const { maxWidth, maxHeight, quality = 0.8, type } = options;
  const outputType = type ?? (file.type === "image/png" ? "image/png" : "image/jpeg");
  const widthCap = toPixelCap(maxWidth);
  const heightCap = toPixelCap(maxHeight);

  const bitmap = await createImageBitmap(file);
  try {
    let { width, height } = bitmap;

    if (widthCap !== undefined && width > widthCap) {
      height = Math.max(1, Math.round(height * (widthCap / width)));
      width = widthCap;
    }
    if (heightCap !== undefined && height > heightCap) {
      width = Math.max(1, Math.round(width * (heightCap / height)));
      height = heightCap;
    }

    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Failed to get canvas context");

    context.drawImage(bitmap, 0, 0, width, height);

    const blob = await canvas.convertToBlob({ type: outputType, quality });
    const compressed = new File([blob], file.name, {
      type: outputType,
      lastModified: Date.now(),
    });

    // The original is only a valid fallback at its own size: a resized request must never get the full-size file (and its EXIF) back.
    const wasResized = width !== bitmap.width || height !== bitmap.height;
    return wasResized || compressed.size < file.size ? compressed : file;
  } finally {
    bitmap.close();
  }
}

function toPixelCap(value: number | undefined): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    return undefined;
  return Math.max(1, Math.floor(value));
}
