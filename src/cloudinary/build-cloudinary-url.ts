import { CLOUDINARY_HOST, isUrlBreakingCharacterCode } from "./_shared.js";

/** Cloudinary's asset types. `image` covers most delivery; `raw` is for files it does
 *  not transform, like a PDF served as-is. */
export type CloudinaryAssetType = "image" | "video" | "raw";

export interface BuildCloudinaryUrlOptions {
  /** Letters, digits, "-" and "_", up to 128 characters; anything else gives "". */
  cloudName: string;
  /** Folders included, such as "blog-covers/post-42"; spaces, ?, # and \ are encoded. */
  publicId: string;
  /** A chain such as "c_limit,w_800/f_auto/q_auto"; omit it for the original. */
  transform?: string;
  /** Defaults to "image". */
  assetType?: CloudinaryAssetType;
  /** Digits only, written as `v<digits>`; anything else gives "".
   *  Without it, an id with a folder gets `v1`. */
  version?: string | number;
}

const VERSION_DIGITS = /^\d{1,20}$/;
// Cloudinary allows letters, digits and `-`; `_` is kept so an older account's name still builds.
const CLOUD_NAME = /^[\w-]{1,128}$/;

/**
 * Builds an `upload` delivery URL from the stored public id and version; omit `transform` for the
 * original. `version` goes before the id as `v<digits>`; an id with a folder and no version gets
 * `v1`, as Cloudinary's SDKs add, so a folder like `e_commerce/` isn't read as a transform.
 * Whitespace, control characters, `?`, `#` and `\` in the id are percent-encoded. `""` for `null`,
 * an empty id, a non-digit version, or a cloud name not made of letters, digits, `-` and `_`.
 *
 * @example buildCloudinaryUrl({ cloudName: "demo", publicId: "blog-covers/post-42", version: 1712345678, transform: "c_limit,w_800/f_auto/q_auto" }) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_800/f_auto/q_auto/v1712345678/blog-covers/post-42"
 */
export function buildCloudinaryUrl(
  options: BuildCloudinaryUrlOptions | null | undefined,
): string {
  const {
    cloudName,
    publicId,
    transform,
    assetType = "image",
    version,
  }: Partial<BuildCloudinaryUrlOptions> = options ?? {};
  if (typeof cloudName !== "string" || !CLOUD_NAME.test(cloudName)) return "";
  if (!isFilled(publicId)) return "";

  let versionPath = publicId.includes("/") ? "v1/" : "";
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

function isFilled(value: string | null | undefined): value is string {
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
