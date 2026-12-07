import {
  type BuildCloudinaryUrlOptions,
  buildCloudinaryUrl,
} from "./build-cloudinary-url.js";

export interface BuildCloudinaryUrlVariantsOptions<
  TVariants extends Readonly<Record<string, string>>,
> extends Omit<BuildCloudinaryUrlOptions, "transform"> {
  /** Transforms by name, such as `{ thumb: "c_fill,w_96" }`; you get one URL per name. */
  variants: TVariants | null | undefined;
}

/**
 * Builds one URL per named transform from a single public id and version, keyed and typed by
 * the `variants` map you pass. The names and transforms are yours; each URL is what
 * `buildCloudinaryUrl` returns for that transform, so `""` when a part is empty or invalid.
 * `null` options are `{}`.
 *
 * @example buildCloudinaryUrlVariants({ cloudName: "demo", publicId: "a", version: 1, variants: { thumb: "c_fill,g_auto,w_96,h_96/f_auto/q_auto" } }) // { thumb: "https://res.cloudinary.com/demo/image/upload/c_fill,g_auto,w_96,h_96/f_auto/q_auto/v1/a" }
 */
export function buildCloudinaryUrlVariants<
  TVariants extends Readonly<Record<string, string>>,
>(
  options: BuildCloudinaryUrlVariantsOptions<TVariants> | null | undefined,
): Record<keyof TVariants, string> {
  const entries: [string, string][] = [];
  if (options) {
    const { variants, ...urlOptions } = options;
    for (const [name, transform] of Object.entries(variants ?? {})) {
      entries.push([name, buildCloudinaryUrl({ ...urlOptions, transform })]);
    }
  }
  // Object.fromEntries can't carry the key type; the entries are exactly the keys of `variants`.
  return Object.fromEntries(entries) as Record<keyof TVariants, string>;
}
