import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { chunk } from "../../src/array/chunk.js";

describe("chunk", () => {
  it("splits array into chunks of given size", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns single chunk when size >= array length", () => {
    expect(chunk([1, 2, 3], 10)).toEqual([[1, 2, 3]]);
  });

  it("returns empty array for empty input", () => {
    expect(chunk([], 2)).toEqual([]);
  });

  it("throws RangeError for size <= 0", () => {
    expect(() => chunk([1, 2, 3], 0)).toThrow(RangeError);
    expect(() => chunk([1, 2, 3], -1)).toThrow(RangeError);
  });

  it("infers T[][] return type", () => {
    const result = chunk(["a", "b", "c"], 2);
    expectTypeOf(result).toEqualTypeOf<string[][]>();
  });
});
