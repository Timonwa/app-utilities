export interface CompressImageOptions {
  /** Pixels; shrinks to fit, keeping the aspect ratio. Ignored unless positive. */
  maxWidth?: number;
  /** Pixels; shrinks to fit, keeping the aspect ratio. Ignored unless positive. */
  maxHeight?: number;
  /** From 0 to 1, for lossy types such as JPEG and WebP. Defaults to 0.8. */
  quality?: number;
  /** A MIME type such as "image/webp"; PNG if the browser can't encode it. Without it,
   *  PNG and WebP keep their type, GIF and SVG are left alone, the rest become JPEG. */
  type?: string;
}

/**
 * Resizes and re-encodes an image File in the browser, keeping its aspect ratio and EXIF orientation.
 * PNG and WebP keep their format and the rest become JPEG at `quality` 0.8; GIF and SVG are left alone
 * unless `type` is set. Type and extension follow what the browser encoded (PNG if it can't write `type`).
 * With no `type` and no resize, a larger re-encode returns the original, metadata and all; caps that aren't
 * positive numbers are ignored. A file the browser can't decode (HEIC in Chrome) comes back as is, as on a server.
 *
 * @example await compressImage(photo, { maxWidth: 1920 }) // a 4000x3000 photo.jpg comes back as a 1920x1440 photo.jpg
 */
export async function compressImage(
  file: File,
  options?: CompressImageOptions | null,
): Promise<File> {
  if (typeof createImageBitmap !== "function" || typeof OffscreenCanvas !== "function") {
    return file;
  }

  const { maxWidth, maxHeight, quality = 0.8, type } = options ?? {};
  const requestedType = type || undefined;
  // Canvas keeps only a GIF's first frame and rasterizes an SVG, so neither is re-encoded unless asked.
  if (!requestedType && (file.type === "image/gif" || file.type === "image/svg+xml")) {
    return file;
  }
  const outputType = requestedType ?? getDefaultOutputType(file.type);
  const widthCap = toPixelCap(maxWidth);
  const heightCap = toPixelCap(maxHeight);

  const decoded = await decodeImage(file);
  if (!decoded) return file;

  let bitmap = decoded;
  try {
    const { width, height } = getCappedSize(decoded, widthCap, heightCap);
    const wasResized = width !== decoded.width || height !== decoded.height;
    if (wasResized) bitmap = await resizeBitmap(decoded, width, height);

    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Failed to get canvas context");

    context.drawImage(bitmap, 0, 0, width, height);

    const blob = await canvas.convertToBlob({ type: outputType, quality });
    // Browsers encode a type they can't write as PNG, so the blob, not the request, says what this is.
    const encodedType = blob.type || outputType;
    const compressed = new File([blob], renameForImageType(file, encodedType), {
      type: encodedType,
      lastModified: Date.now(),
    });

    // The original is only a fallback for a plain recompression: a resize or a requested type must be honoured.
    if (!requestedType && !wasResized && compressed.size >= file.size) return file;
    return compressed;
  } finally {
    if (bitmap !== decoded) bitmap.close();
    decoded.close();
  }
}

async function decodeImage(file: File): Promise<ImageBitmap | undefined> {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    // Chrome can't decode HEIC, and a corrupt file fails the same way; the caller keeps the original.
    return undefined;
  }
}

async function resizeBitmap(
  bitmap: ImageBitmap,
  width: number,
  height: number,
): Promise<ImageBitmap> {
  try {
    // A high-quality resample at decode time; drawImage's default filter aliases on large reductions.
    return await createImageBitmap(bitmap, {
      resizeWidth: width,
      resizeHeight: height,
      resizeQuality: "high",
    });
  } catch {
    return bitmap;
  }
}

function getCappedSize(
  bitmap: ImageBitmap,
  widthCap: number | undefined,
  heightCap: number | undefined,
): { width: number; height: number } {
  let { width, height } = bitmap;
  if (widthCap !== undefined && width > widthCap) {
    height = Math.max(1, Math.round(height * (widthCap / width)));
    width = widthCap;
  }
  if (heightCap !== undefined && height > heightCap) {
    width = Math.max(1, Math.round(width * (heightCap / height)));
    height = heightCap;
  }
  return { width, height };
}

function getDefaultOutputType(inputType: string): string {
  return inputType === "image/png" || inputType === "image/webp"
    ? inputType
    : "image/jpeg";
}

function renameForImageType(file: File, encodedType: string): string {
  if (encodedType === file.type) return file.name;
  const subtype = /^image\/([a-z0-9.+-]{1,32})$/.exec(encodedType)?.[1];
  if (!subtype) return file.name;
  const extension = subtype === "jpeg" ? "jpg" : subtype;
  const dotIndex = file.name.lastIndexOf(".");
  // A leading dot marks a hidden file, not an extension.
  const stem = dotIndex > 0 ? file.name.slice(0, dotIndex) : file.name;
  return `${stem}.${extension}`;
}

function toPixelCap(value: number | undefined): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    return undefined;
  return Math.max(1, Math.floor(value));
}
