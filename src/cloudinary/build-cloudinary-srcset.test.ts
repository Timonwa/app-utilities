import { describe, expect, it } from "vitest";
import { HOST, SAMPLE_UPLOAD_URL } from "./_test-helpers.js";
import { buildCloudinarySrcset } from "./index.js";

const rung = (width: number, base = `${HOST}/d/image/upload`, rest = "v1/a.jpg") =>
  `${base}/c_limit,w_${width}/f_auto/q_auto/${rest} ${width}w`;

describe("buildCloudinarySrcset", () => {
  it("builds the default ladder as c_limit,w_N/f_auto/q_auto candidates", () => {
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL)).toBe(
      [480, 768, 1024, 1280, 1600].map((width) => rung(width)).join(", "),
    );
  });

  // dpr_auto on a w candidate made 2x screens download about 4x the pixels.
  it("asks for no dpr_auto, since the w descriptor already selects for density", () => {
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL)).not.toContain("dpr_");
  });

  it("honours custom widths, in the order given", () => {
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL, [640, 320])).toBe(
      `${rung(640)}, ${rung(320)}`,
    );
  });

  it("skips widths that aren't positive whole numbers", () => {
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL, [0, -5, 1.5, Number.NaN, 320])).toBe(
      rung(320),
    );
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL, [])).toBe("");
    expect(buildCloudinarySrcset(SAMPLE_UPLOAD_URL, null)).toBe("");
  });

  it("chains each rung after an existing crop instead of merging into it", () => {
    expect(
      buildCloudinarySrcset(`${HOST}/d/image/upload/c_fill,w_300,h_200/v1/a.jpg`, [480]),
    ).toBe(rung(480, `${HOST}/d/image/upload/c_fill,w_300,h_200`));
  });

  it("returns an empty srcset for a URL that can't take a transform", () => {
    for (const url of [
      "https://example.com/a.jpg",
      "https://res.cloudinary.com.evil.example/d/image/upload/a.jpg",
      `${HOST}/d/image/upload/s--AbCd1234--/v1/a.jpg`,
      `${HOST}/d/image/authenticated/s--AbCd1234--/v1/a.jpg`,
      null,
    ]) {
      expect(buildCloudinarySrcset(url)).toBe("");
    }
  });

  it("builds a srcset for http and protocol-relative Cloudinary URLs", () => {
    expect(
      buildCloudinarySrcset("//res.cloudinary.com/d/image/upload/v1/a.jpg", [320]),
    ).toBe(rung(320, "//res.cloudinary.com/d/image/upload"));
    expect(
      buildCloudinarySrcset("http://res.cloudinary.com/d/image/upload/a.jpg", [320]),
    ).toBe(rung(320, "http://res.cloudinary.com/d/image/upload", "a.jpg"));
  });
});

describe("buildCloudinarySrcset on fetch URLs", () => {
  // Every rung used to be the unresized fetch URL, labelled with a width it didn't have.
  it("resizes each rung before the remote URL", () => {
    const remote = "https://example.com/upload/a.jpg";
    expect(buildCloudinarySrcset(`${HOST}/d/image/fetch/${remote}`, [320, 640])).toBe(
      `${rung(320, `${HOST}/d/image/fetch`, remote)}, ${rung(640, `${HOST}/d/image/fetch`, remote)}`,
    );
  });
});
