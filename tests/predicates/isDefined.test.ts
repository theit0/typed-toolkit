import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { isDefined } from "../../src/predicates/isDefined.js";

describe("isDefined", () => {
  it("returns true for defined values", () => {
    expect(isDefined(1)).toBe(true);
    expect(isDefined(null)).toBe(true);
    expect(isDefined("")).toBe(true);
    expect(isDefined(0)).toBe(true);
  });

  it("returns false for undefined", () => {
    expect(isDefined(undefined)).toBe(false);
  });

  it("narrows out undefined in filter", () => {
    const arr: (string | undefined)[] = ["a", undefined, "b"];
    const result = arr.filter(isDefined);
    expect(result).toEqual(["a", "b"]);
    expectTypeOf(result).toEqualTypeOf<string[]>();
  });
});
