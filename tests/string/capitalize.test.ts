import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { capitalize } from "../../src/string/capitalize.js";

describe("capitalize", () => {
  it("capitalizes first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("world")).toBe("World");
  });

  it("returns empty string unchanged", () => {
    expect(capitalize("")).toBe("");
  });

  it("leaves already-capitalized strings unchanged", () => {
    expect(capitalize("Hello")).toBe("Hello");
  });

  it("handles single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  it("infers Capitalize<T> return type for literal strings", () => {
    const result = capitalize("hello");
    expectTypeOf(result).toEqualTypeOf<Capitalize<"hello">>();
  });
});
