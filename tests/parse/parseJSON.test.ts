import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { parseJSON } from "../../src/parse/parseJSON.js";
import type { Result } from "../../src/types.js";

describe("parseJSON", () => {
  it("parses valid JSON", () => {
    const result = parseJSON<{ name: string }>('{"name":"Alice"}');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toEqual({ name: "Alice" });
  });

  it("returns err for invalid JSON", () => {
    const result = parseJSON("{not-json}");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(typeof result.error).toBe("string");
  });

  it("parses arrays", () => {
    const result = parseJSON<number[]>("[1,2,3]");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toEqual([1, 2, 3]);
  });

  it("infers Result<T, string> return type", () => {
    const result = parseJSON<{ id: number }>('{"id":1}');
    expectTypeOf(result).toEqualTypeOf<Result<{ id: number }, string>>();
  });
});
