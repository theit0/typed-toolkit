import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { groupBy } from "../../src/array/groupBy.js";

describe("groupBy", () => {
  it("groups items by key function", () => {
    const result = groupBy(["one", "two", "three"], (s) => s.length);
    expect(result[3]).toEqual(["one", "two"]);
    expect(result[5]).toEqual(["three"]);
  });

  it("handles empty input", () => {
    expect(groupBy([], (x: string) => x)).toEqual({});
  });

  it("groups objects by property", () => {
    const users = [
      { role: "admin", name: "Alice" },
      { role: "user", name: "Bob" },
      { role: "admin", name: "Carol" },
    ] as const;
    const result = groupBy(users, (u) => u.role);
    expect(result["admin"]).toHaveLength(2);
    expect(result["user"]).toHaveLength(1);
  });

  it("infers Partial<Record<K, T[]>> return type", () => {
    const result = groupBy(["a", "b"], (s) => s.length);
    expectTypeOf(result).toEqualTypeOf<Partial<Record<number, string[]>>>();
  });
});
