import { describe, expect, it } from "vitest";
import { findFirstErrorMessage } from "./index.js";

describe("findFirstErrorMessage", () => {
  it("finds the first message at any depth", () => {
    expect(findFirstErrorMessage({ name: { message: "Required" } })).toBe("Required");
    expect(
      findFirstErrorMessage({ venue: { name: { message: "Venue name is required" } } }),
    ).toBe("Venue name is required");
  });

  it("skips empty messages and returns undefined when there are none", () => {
    expect(findFirstErrorMessage({ a: { message: "" }, b: { message: "Real" } })).toBe(
      "Real",
    );
    expect(findFirstErrorMessage({})).toBeUndefined();
    expect(findFirstErrorMessage(null)).toBeUndefined();
  });

  it("prefers a parent message over descending further", () => {
    expect(
      findFirstErrorMessage({ message: "Top-level", nested: { message: "Deeper" } }),
    ).toBe("Top-level");
  });

  it("walks arrays of field errors", () => {
    expect(
      findFirstErrorMessage({ tickets: [{}, { price: { message: "Too low" } }] }),
    ).toBe("Too low");
  });

  it("ignores non-string message values", () => {
    expect(findFirstErrorMessage({ a: { message: 42 } })).toBeUndefined();
  });
});

// Stands in for a DOM element: not a plain object, and cyclic like React's fiber properties.
class FakeInputElement {
  name = "email";
  message = "text from the DOM node";
  fiber: { stateNode: FakeInputElement };
  constructor() {
    this.fiber = { stateNode: this };
  }
}

describe("react-hook-form error trees", () => {
  it("does not recurse into a cyclic ref element", () => {
    const errors = {
      email: { type: "required", message: "", ref: new FakeInputElement() },
      name: {
        type: "required",
        message: "Name is required",
        ref: new FakeInputElement(),
      },
    };
    expect(findFirstErrorMessage(errors)).toBe("Name is required");
  });

  it("never returns a message-like field from a ref", () => {
    const plainRef = { name: "email", message: "from the ref", focus: () => {} };
    expect(
      findFirstErrorMessage({ email: { type: "validate", message: "", ref: plainRef } }),
    ).toBeUndefined();
    expect(
      findFirstErrorMessage({
        email: { type: "validate", ref: new FakeInputElement() },
      }),
    ).toBeUndefined();
  });

  it("still walks a form field that is itself named ref", () => {
    expect(
      findFirstErrorMessage({
        ref: { type: "required", message: "Reference is required" },
      }),
    ).toBe("Reference is required");
  });

  it("survives a self-cycle and a cycle through an array", () => {
    const selfCycle: Record<string, unknown> = { message: "" };
    selfCycle.self = selfCycle;
    expect(findFirstErrorMessage(selfCycle)).toBeUndefined();

    const list: unknown[] = [];
    const parent = { items: list };
    list.push(parent, { message: "Found after the cycle" });
    expect(findFirstErrorMessage(parent)).toBe("Found after the cycle");
  });

  it("reads null-prototype objects and RHF's root errors on field arrays", () => {
    const leaf = Object.assign(Object.create(null), { message: "From a null prototype" });
    expect(findFirstErrorMessage({ field: leaf })).toBe("From a null prototype");

    const tickets = Object.assign([], {
      root: { type: "min", message: "Add a ticket" },
    });
    expect(findFirstErrorMessage({ tickets })).toBe("Add a ticket");
  });

  it("does not walk into class instances and other non-plain children", () => {
    expect(findFirstErrorMessage({ field: new FakeInputElement() })).toBeUndefined();
    expect(findFirstErrorMessage({ when: new Date(0) })).toBeUndefined();
  });
});

describe("non-plain roots", () => {
  it("returns an Error root's own message, as before", () => {
    expect(findFirstErrorMessage(new Error("Venue name is required"))).toBe(
      "Venue name is required",
    );
  });

  it("returns a class-instance root's own message, as before", () => {
    expect(findFirstErrorMessage(new FakeInputElement())).toBe("text from the DOM node");
  });

  it("still walks a non-plain root's plain children when it has no message", () => {
    class FormErrors {
      email = { type: "required", message: "Email is required" };
    }
    expect(findFirstErrorMessage(new FormErrors())).toBe("Email is required");
    expect(findFirstErrorMessage(new Error(""))).toBeUndefined();
  });
});
