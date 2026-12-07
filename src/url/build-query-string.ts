export type QueryValue = string | number | boolean | bigint | Date;
export type QueryParams = Readonly<
  Record<string, QueryValue | readonly QueryValue[] | null | undefined>
>;

export interface BuildQueryStringOptions {
  /** Adds "?" before a non-empty result. Defaults to false. */
  prefix?: boolean;
  /** Drops "" values too; null, undefined, NaN and invalid dates are always dropped. */
  omitEmptyStrings?: boolean;
}

const isQueryValueList = (
  raw: QueryValue | readonly QueryValue[],
): raw is readonly QueryValue[] => Array.isArray(raw);

function listQueryValues(raw: QueryParams[string]): readonly QueryValue[] {
  if (raw === null || raw === undefined) return [];
  return isQueryValueList(raw) ? raw : [raw];
}

function formatQueryValue(value: QueryValue | null | undefined): string | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "number" && !Number.isFinite(value)) return undefined;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : value.toISOString();
  }
  return String(value);
}

/**
 * A URL query string from a plain object: `undefined`, `null`, `NaN`, infinities and invalid
 * dates skipped, arrays as repeated keys, dates as ISO strings. Encoded by `URLSearchParams`, so
 * a space is `+`. `prefix: true` adds "?" when non-empty; `omitEmptyStrings: true` drops "" too.
 *
 * @example buildQueryString({ q: "tea cups", page: 2, tag: ["a", "b"], sort: undefined }) // "q=tea+cups&page=2&tag=a&tag=b"
 */
export function buildQueryString(
  params: QueryParams | null | undefined,
  options?: BuildQueryStringOptions | null,
): string {
  const { prefix, omitEmptyStrings } = options ?? {};
  const search = new URLSearchParams();
  for (const [key, raw] of Object.entries(params ?? {})) {
    for (const value of listQueryValues(raw)) {
      const text = formatQueryValue(value);
      if (text === undefined || (omitEmptyStrings && text === "")) continue;
      search.append(key, text);
    }
  }
  const query = search.toString();
  return prefix && query ? `?${query}` : query;
}
