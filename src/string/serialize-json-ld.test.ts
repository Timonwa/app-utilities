import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "./index.js";

describe("serializeJsonLd", () => {
  it("cannot close the script tag it sits in", () => {
    const output = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(output).not.toMatch(/[<>]/);
    expect(output).toBe(
      '{"name":"\\u003c/script\\u003e\\u003cscript\\u003ealert(1)\\u003c/script\\u003e"}',
    );
  });

  it("returns what its documented example shows", () => {
    expect(serializeJsonLd({ name: "</script>" })).toBe(
      '{"name":"\\u003c/script\\u003e"}',
    );
  });

  it("escapes ampersands and the line separators", () => {
    expect(serializeJsonLd({ a: "x & y\u2028z\u2029" })).toBe(
      '{"a":"x \\u0026 y\\u2028z\\u2029"}',
    );
  });

  it("parses back to the same data", () => {
    const data = { "@type": "Article", headline: "A <b> & C", tags: ["x", "</y>"] };
    expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
  });

  it("serializes undefined as null and throws on circular data", () => {
    expect(serializeJsonLd(undefined)).toBe("null");
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(() => serializeJsonLd(circular)).toThrow(TypeError);
  });
});
