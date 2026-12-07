import { CLOUDINARY_HOST, isUrlBreakingCharacterCode } from "./_shared.js";

/** Cloudinary's asset types. `image` covers most delivery; `raw` is for files it does
 *  not transform, like a PDF served as-is. */
export type CloudinaryAssetType = "image" | "video" | "raw";

export interface BuildCloudinaryUrlOptions {
  cloudName: string;
  publicId: string;
  transform?: string;
  assetType?: CloudinaryAssetType;
  version?: string | number;
}

const VERSION_DIGITS = /^\d{1,20}$/;

/**
 * Builds an `upload` delivery URL from the stored public id and version; omit `transform` for
 * the original, and end it with `f_auto/q_auto` as their own components. `version` goes before
 * the id as `v<digits>`. Whitespace, control characters, `?`, `#` and `\` in the id are
 * percent-encoded and nothing else is. `""` for an empty cloud name or public id, or a version
 * that isn't digits. Use {@link applyCloudinaryTransform} when you hold a URL already.
 *
 * @example buildCloudinaryUrl({ cloudName: "demo", publicId: "blog-covers/post-42", version: 1712345678, transform: "c_limit,w_800/f_auto/q_auto" }) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_800/f_auto/q_auto/v1712345678/blog-covers/post-42"
 */
export function buildCloudinaryUrl({
  cloudName,
  publicId,
  transform,
  assetType = "image",
  version,
}: BuildCloudinaryUrlOptions): string {
  if (!isFilled(cloudName) || !isFilled(publicId)) return "";

  let versionPath = "";
  if (version != null && version !== "") {
    const digits = typeof version === "number" ? readWholeNumber(version) : version;
    if (!VERSION_DIGITS.test(digits)) return "";
    versionPath = `v${digits}/`;
  }

  const base = `https://${CLOUDINARY_HOST}/${cloudName}/${assetType}/upload`;
  const path = `${versionPath}${encodePublicId(publicId)}`;
  const steps = String(transform ?? "").trim();
  return steps ? `${base}/${steps}/${path}` : `${base}/${path}`;
}

function isFilled(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim() !== "";
}

function readWholeNumber(value: number): string {
  return Number.isSafeInteger(value) && value >= 0 ? String(value) : "";
}

// Character by character, so `%26` and other escapes Cloudinary allows in an id survive.
function encodePublicId(publicId: string): string {
  let encoded = "";
  for (const character of publicId) {
    encoded += isUrlBreakingCharacterCode(character.charCodeAt(0))
      ? encodeURIComponent(character)
      : character;
  }
  return encoded;
}
