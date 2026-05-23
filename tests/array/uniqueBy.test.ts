import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { uniqueBy } from "../../src/array/uniqueBy.js";

describe("uniqueBy", () => {
  it("removes duplicates based on key function", () => {
    const input = [{ id: 1, name: "a" }, { id: 2, name: "b" }, { id: 1, name: "c" }];
    const result = uniqueBy(input, (x) => x.id);
    expect(result).toEqual([{ id: 1, name: "a" }, { id: 2, name: "b" }]);
  });

  it("keeps first occurrence", () => {
    const result = uniqueBy(["foo", "bar", "foo"], (s) => s);
    expect(result).toEqual(["foo", "bar"]);
  });

  it("returns empty array for empty input", () => {
    expect(uniqueBy([], (x: number) => x)).toEqual([]);
  });

  it("infers T[] return type", () => {
    const input = [{ id: 1 }, { id: 2 }];
    const result = uniqueBy(input, (x) => x.id);
    expectTypeOf(result).toEqualTypeOf<{ id: number }[]>();
  });
});
