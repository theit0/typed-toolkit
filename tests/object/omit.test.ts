import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { omit } from "../../src/object/omit.js";

describe("omit", () => {
  it("removes specified keys at runtime", () => {
    const result = omit({ a: 1, b: "hello", c: true }, ["b", "c"]);
    expect(result).toEqual({ a: 1 });
  });

  it("does not mutate the original object", () => {
    const original = { a: 1, b: 2 };
    omit(original, ["b"]);
    expect(original).toEqual({ a: 1, b: 2 });
  });

  it("returns same object when keys is empty", () => {
    const obj = { a: 1, b: 2 };
    const result = omit(obj, []);
    expect(result).toEqual(obj);
  });

  it("infers exact Omit<T, K> return type", () => {
    const result = omit({ a: 1, b: "hello", c: true }, ["b", "c"]);
    expectTypeOf(result).toEqualTypeOf<{ a: number }>();
  });

  it("does not include omitted keys in the type", () => {
    const result = omit({ a: 1, b: 2 }, ["b"]);
    expectTypeOf(result).not.toHaveProperty("b");
  });
});
