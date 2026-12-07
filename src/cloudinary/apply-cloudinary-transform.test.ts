import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import { applyCloudinaryTransform } from "./index.js";

describe("applyCloudinaryTransform", () => {
  it("inserts ahead of a version segment", () => {
    expect(applyCloudinaryTransform(`${HOST}/d/image/upload/v1234/a.jpg`, "w_40")).toBe(
      `${HOST}/d/image/upload/w_40/v1234/a.jpg`,
    );
  });

  // Comma-merging into the existing component mixed two crops into one step (a live 400).
  it("chains after existing transforms as its own component", () => {
    expect(
      applyCloudinaryTransform(`${HOST}/d/image/upload/c_fill,h_20/a.jpg`, "w_40"),
    ).toBe(`${HOST}/d/image/upload/c_fill,h_20/w_40/a.jpg`);
  });

  it("chains after every component of a multi-step chain, before the version", () => {
    expect(
      applyCloudinaryTransform(
        `${HOST}/d/image/upload/c_fill,w_300,h_200/e_sepia/v1/a.jpg`,
        "w_40",
      ),
    ).toBe(`${HOST}/d/image/upload/c_fill,w_300,h_200/e_sepia/w_40/v1/a.jpg`);
  });

  it("recognizes decimal, colon and named-transformation components", () => {
    expect(
      applyCloudinaryTransform(
        `${HOST}/d/image/upload/w_0.5/e_blur:1000/t_card_v1/v1/a.jpg`,
        "w_40",
      ),
    ).toBe(`${HOST}/d/image/upload/w_0.5/e_blur:1000/t_card_v1/w_40/v1/a.jpg`);
  });

  // The bug in the original: a folder segment is not a version segment, so it was
  // treated as a transform chain and comma-joined into one, producing a 404.
  it("does not mistake a folder for a transform chain", () => {
    expect(applyCloudinaryTransform(`${HOST}/d/image/upload/folder/a.jpg`, "w_40")).toBe(
      `${HOST}/d/image/upload/w_40/folder/a.jpg`,
    );
  });

  // Any `word_word` folder used to read as a chain: `user_uploads,w_40/a.jpg` 404s.
  it("does not mistake an underscored folder for a transform chain", () => {
    expect(
      applyCloudinaryTransform(`${HOST}/d/image/upload/user_uploads/a.jpg`, "w_40"),
    ).toBe(`${HOST}/d/image/upload/w_40/user_uploads/a.jpg`);
    expect(applyCloudinaryTransform(`${HOST}/d/image/upload/my_photo`, "w_40")).toBe(
      `${HOST}/d/image/upload/w_40/my_photo`,
    );
  });

  it("does not mistake a bare filename for a transform chain", () => {
    expect(applyCloudinaryTransform(`${HOST}/d/image/upload/sample.jpg`, "w_40")).toBe(
      `${HOST}/d/image/upload/w_40/sample.jpg`,
    );
  });

  it("leaves a non-Cloudinary URL alone", () => {
    expect(applyCloudinaryTransform("https://example.com/a.jpg", "w_40")).toBe(
      "https://example.com/a.jpg",
    );
  });

  it("leaves a look-alike host alone", () => {
    const lookAlike = "https://res.cloudinary.com.evil.example/d/image/upload/a.jpg";
    const mention = "https://evil.example/d/image/upload/a.jpg?next=res.cloudinary.com";
    expect(applyCloudinaryTransform(lookAlike, "w_40")).toBe(lookAlike);
    expect(applyCloudinaryTransform(mention, "w_40")).toBe(mention);
  });

  // Byte-for-byte what earlier releases produced for these prefixes.
  it("transforms http and protocol-relative Cloudinary URLs as before", () => {
    expect(
      applyCloudinaryTransform(
        "http://res.cloudinary.com/d/image/upload/v1/a.jpg",
        "w_40",
      ),
    ).toBe("http://res.cloudinary.com/d/image/upload/w_40/v1/a.jpg");
    expect(
      applyCloudinaryTransform("//res.cloudinary.com/d/image/upload/v1/a.jpg", "w_40"),
    ).toBe("//res.cloudinary.com/d/image/upload/w_40/v1/a.jpg");
  });

  it("leaves look-alike hosts behind http and protocol-relative prefixes alone", () => {
    const httpLookAlike = "http://res.cloudinary.com.evil.example/d/image/upload/a.jpg";
    const relativeLookAlike = "//res.cloudinary.com.evil.example/d/image/upload/a.jpg";
    expect(applyCloudinaryTransform(httpLookAlike, "w_40")).toBe(httpLookAlike);
    expect(applyCloudinaryTransform(relativeLookAlike, "w_40")).toBe(relativeLookAlike);
  });
});
