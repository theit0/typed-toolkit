import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { parseNumber } from "../../src/parse/parseNumber.js";
import type { Result } from "../../src/types.js";

describe("parseNumber", () => {
  it("parses integer strings", () => {
    const result = parseNumber("42");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBe(42);
  });

  it("parses float strings", () => {
    const result = parseNumber("3.14");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBeCloseTo(3.14);
  });

  it("returns err for non-numeric strings", () => {
    const result = parseNumber("abc");
    expect(result.ok).toBe(false);
  });

  it("returns err for empty string", () => {
    const result = parseNumber("  ");
    expect(result.ok).toBe(false);
  });

  it("handles negative numbers", () => {
    const result = parseNumber("-7");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBe(-7);
  });

  it("infers Result<number, string> return type", () => {
    const result = parseNumber("1");
    expectTypeOf(result).toEqualTypeOf<Result<number, string>>();
  });
});
