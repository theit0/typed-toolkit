import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { unique } from "../../src/array/unique.js";

describe("unique", () => {
  it("removes duplicate primitives", () => {
    expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
  });

  it("preserves order of first occurrence", () => {
    expect(unique(["b", "a", "b", "c"])).toEqual(["b", "a", "c"]);
  });

  it("returns empty array for empty input", () => {
    expect(unique([])).toEqual([]);
  });

  it("infers T[] return type", () => {
    const result = unique([1, 2, 3]);
    expectTypeOf(result).toEqualTypeOf<number[]>();
  });
});
