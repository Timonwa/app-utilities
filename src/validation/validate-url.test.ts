import { describe, expect, it } from "vitest";
import { DEFAULT_URL_MESSAGES, validateUrl } from "./index.js";

describe("form validators", () => {
  it("urls", () => {
    expect(validateUrl("https://example.com").valid).toBe(true);
    expect(validateUrl("not a url").valid).toBe(false);
  });

  it("requires an absolute URL", () => {
    expect(validateUrl("/relative/path").valid).toBe(false);
    expect(validateUrl("example.com").valid).toBe(false);
  });

  it("accepts other schemes when they are listed in protocols", () => {
    expect(
      validateUrl("ftp://files.example.com", { protocols: ["http:", "https:", "ftp:"] })
        .valid,
    ).toBe(true);
    expect(validateUrl("ftp://files.example.com", { protocols: ["ftp"] }).valid).toBe(
      true,
    );
  });
});

describe("protocol allowlist", () => {
  it("accepts http and https by default, in any case", () => {
    expect(validateUrl("http://example.com").valid).toBe(true);
    expect(validateUrl("HTTPS://example.com").valid).toBe(true);
  });

  it("rejects script-bearing and local schemes by default, so the value is safe as an href", () => {
    for (const url of [
      "javascript:alert(1)",
      "JavaScript:alert(1)",
      "data:text/html,<script>alert(1)</script>",
      "vbscript:msgbox(1)",
      "file:///etc/passwd",
      "ftp://files.example.com",
    ]) {
      expect(validateUrl(url), url).toEqual({
        valid: false,
        message: "URL must use http or https",
      });
    }
  });

  it("names every allowed protocol in the message", () => {
    expect(
      validateUrl("javascript:alert(1)", { protocols: ["http:", "https:", "mailto:"] })
        .message,
    ).toBe("URL must use http, https or mailto");
    expect(validateUrl("http://example.com", { protocols: ["https:"] }).message).toBe(
      "URL must use https",
    );
  });

  it("rejects every URL when no protocol is allowed", () => {
    expect(validateUrl("https://example.com", { protocols: [] }).message).toBe(
      "URL must use an allowed protocol",
    );
  });

  it("treats null and undefined as an invalid URL", () => {
    expect(validateUrl(null as never).message).toBe("Invalid URL format");
    expect(validateUrl(undefined as never, null as never).message).toBe(
      "Invalid URL format",
    );
  });
});

describe("messages", () => {
  it("replaces the format message", () => {
    expect(validateUrl("nope", { messages: { invalidFormat: "Bad link" } }).message).toBe(
      "Bad link",
    );
  });

  it("passes the normalized allowed protocols to a message function", () => {
    expect(
      validateUrl("ftp://x.com", {
        protocols: ["HTTPS"],
        messages: {
          disallowedProtocol: ({ protocols }) => `Only ${protocols.join("/")}`,
        },
      }).message,
    ).toBe("Only https:");
    expect(DEFAULT_URL_MESSAGES.invalidFormat).toBe("Invalid URL format");
  });
});
