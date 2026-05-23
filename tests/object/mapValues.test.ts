import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { mapValues } from "../../src/object/mapValues.js";

describe("mapValues", () => {
  it("transforms each value at runtime", () => {
    const result = mapValues({ a: 1, b: 2, c: 3 }, (v) => v * 2);
    expect(result).toEqual({ a: 2, b: 4, c: 6 });
  });

  it("passes the key as second argument to fn", () => {
    const keys: string[] = [];
    mapValues({ x: 1, y: 2 }, (_, k) => { keys.push(k); return k; });
    expect(keys.sort()).toEqual(["x", "y"]);
  });

  it("preserves all keys", () => {
    const result = mapValues({ a: 1, b: 2 }, (v) => String(v));
    expect(Object.keys(result)).toEqual(expect.arrayContaining(["a", "b"]));
  });

  it("infers Record<K, U> return type", () => {
    const result = mapValues({ a: 1, b: 2 }, (v) => v.toString());
    expectTypeOf(result).toEqualTypeOf<Record<"a" | "b", string>>();
  });
});
