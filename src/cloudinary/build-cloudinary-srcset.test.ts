import { describe, expect, it } from "vitest";
import { HOST, SAMPLE_UPLOAD_URL } from "./_test-helpers.js";
import { buildCloudinarySrcset } from "./index.js";

describe("buildCloudinarySrcset", () => {
  it("builds a srcset over the default ladder", () => {
    const srcset = buildCloudinarySrcset(SAMPLE_UPLOAD_URL);
    expect(srcset.split(", ")).toHaveLength(5);
    expect(srcset).toContain("480w");
    expect(srcset).toContain("1600w");
  });

  it("returns an empty srcset for a non-Cloudinary URL, so the attribute can be dropped", () => {
    expect(buildCloudinarySrcset("https://example.com/a.jpg")).toBe("");
  });

  it("honours custom widths, in the order given", () => {
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL, [320, 640])).toBe(
      `${HOST}/d/image/upload/w_320,c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg 320w, ` +
        `${HOST}/d/image/upload/w_640,c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg 640w`,
    );
  });

  // Byte-for-byte what earlier releases produced: a changed URL is a new billed derivative.
  it("builds the default ladder for a plain URL exactly as before", () => {
    const rung = (width: number) =>
      `${HOST}/d/image/upload/w_${width},c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg ${width}w`;
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL)).toBe(
      [480, 768, 1024, 1280, 1600].map(rung).join(", "),
    );
  });

  it("chains each rung after an existing crop instead of merging into it", () => {
    expect(
      buildCloudinarySrcset(`${HOST}/d/image/upload/c_fill,w_300,h_200/v1/a.jpg`, [480]),
    ).toBe(
      `${HOST}/d/image/upload/c_fill,w_300,h_200/w_480,c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg 480w`,
    );
  });

  it("returns an empty srcset for a look-alike host", () => {
    expect(
      buildCloudinarySrcset(
        "https://res.cloudinary.com.evil.example/d/image/upload/a.jpg",
      ),
    ).toBe("");
  });

  it("every entry in the ladder is resized, not just labelled", () => {
    const srcset = buildCloudinarySrcset(SAMPLE_UPLOAD_URL);
    for (const entry of srcset.split(", ")) {
      const [url, descriptor] = entry.split(" ");
      expect(url).toContain(`w_${descriptor?.replace("w", "")},c_limit`);
    }
  });

  it("builds a srcset for http and protocol-relative Cloudinary URLs as before", () => {
    expect(
      buildCloudinarySrcset("//res.cloudinary.com/d/image/upload/v1/a.jpg", [320]),
    ).toBe(
      "//res.cloudinary.com/d/image/upload/w_320,c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg 320w",
    );
    expect(
      buildCloudinarySrcset("http://res.cloudinary.com/d/image/upload/a.jpg", [320]),
    ).toBe(
      "http://res.cloudinary.com/d/image/upload/w_320,c_limit,q_auto,f_auto,dpr_auto/a.jpg 320w",
    );
  });
});
