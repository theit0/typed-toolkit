import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { pick } from "../../src/object/pick.js";

describe("pick", () => {
  it("returns correct property subset at runtime", () => {
    const obj = { a: 1, b: "hello", c: true };
    const result = pick(obj, ["a", "b"]);
    expect(result).toEqual({ a: 1, b: "hello" });
  });

  it("does not include omitted keys", () => {
    const result = pick({ a: 1, b: 2, c: 3 }, ["a"]);
    expect(result).not.toHaveProperty("b");
    expect(result).not.toHaveProperty("c");
  });

  it("returns empty object when keys is empty", () => {
    const result = pick({ a: 1, b: 2 }, []);
    expect(result).toEqual({});
  });

  it("infers exact Pick<T, K> return type", () => {
    const obj = { a: 1, b: "hello", c: true };
    const result = pick(obj, ["a", "b"]);
    expectTypeOf(result).toEqualTypeOf<{ a: number; b: string }>();
  });

  it("excludes c from the inferred type", () => {
    const result = pick({ a: 1, b: "x", c: true }, ["a", "b"]);
    expectTypeOf(result).not.toHaveProperty("c");
  });
});
