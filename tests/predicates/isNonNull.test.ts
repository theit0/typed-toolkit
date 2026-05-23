import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { isNonNull } from "../../src/predicates/isNonNull.js";

describe("isNonNull", () => {
  it("returns true for non-null values", () => {
    expect(isNonNull(1)).toBe(true);
    expect(isNonNull("hello")).toBe(true);
    expect(isNonNull(false)).toBe(true);
    expect(isNonNull(0)).toBe(true);
  });

  it("returns false for null", () => {
    expect(isNonNull(null)).toBe(false);
  });

  it("returns false for undefined", () => {
    expect(isNonNull(undefined)).toBe(false);
  });

  it("narrows out null and undefined in filter", () => {
    const arr: (number | null | undefined)[] = [1, null, 2, undefined, 3];
    const result = arr.filter(isNonNull);
    expect(result).toEqual([1, 2, 3]);
    expectTypeOf(result).toEqualTypeOf<number[]>();
  });
});
