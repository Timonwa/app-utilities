import { describe, expect, it } from "vitest";
import { DEFAULT_URL_MESSAGES, validateUrl } from "./index.js";

const FULL_ADDRESS = "Enter a full web address, starting with https://";

describe("form validators", () => {
  it("urls", () => {
    expect(validateUrl("https://example.com").valid).toBe(true);
    expect(validateUrl("not a url").valid).toBe(false);
  });

  // Was "Invalid URL format", which named the problem but not the fix.
  it("requires an absolute URL and says it must start with https://", () => {
    expect(validateUrl("/relative/path").valid).toBe(false);
    expect(validateUrl("example.com")).toEqual({ valid: false, message: FULL_ADDRESS });
  });

  it("names the start the allowed protocols need when https isn't one of them", () => {
    expect(validateUrl("nope", { protocols: ["http:"] }).message).toBe(
      "Enter a full web address, starting with http://",
    );
    expect(validateUrl("nope", { protocols: ["mailto:", "tel:"] }).message).toBe(
      "Enter a full address, starting with mailto: or tel:",
    );
    expect(validateUrl("nope", { protocols: [] }).message).toBe("Enter a full address");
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
        message: "Enter a web address that starts with http:// or https://",
      });
    }
  });

  it("names every allowed protocol in the message", () => {
    expect(
      validateUrl("javascript:alert(1)", { protocols: ["http:", "https:", "mailto:"] })
        .message,
    ).toBe("Enter an address that starts with http://, https:// or mailto:");
    expect(validateUrl("http://example.com", { protocols: ["https:"] }).message).toBe(
      "Enter a web address that starts with https://",
    );
  });

  it("rejects every URL when no protocol is allowed", () => {
    expect(validateUrl("https://example.com", { protocols: [] }).message).toBe(
      "Enter an address that uses an allowed protocol",
    );
  });

  it("treats null and undefined as an invalid URL", () => {
    expect(validateUrl(null as never).message).toBe(FULL_ADDRESS);
    expect(validateUrl(undefined as never, null as never).message).toBe(FULL_ADDRESS);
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
    expect(
      typeof DEFAULT_URL_MESSAGES.invalidFormat === "function" &&
        DEFAULT_URL_MESSAGES.invalidFormat({ protocols: ["https:"] }),
    ).toBe(FULL_ADDRESS);
  });

  it("passes the allowed protocols to an invalidFormat function too", () => {
    expect(
      validateUrl("nope", {
        protocols: ["ftp"],
        messages: { invalidFormat: ({ protocols }) => protocols.join() },
      }).message,
    ).toBe("ftp:");
  });
});
