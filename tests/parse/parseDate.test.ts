import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { parseDate } from "../../src/parse/parseDate.js";
import type { Result } from "../../src/types.js";

describe("parseDate", () => {
  it("parses ISO date strings", () => {
    const result = parseDate("2024-01-15");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBeInstanceOf(Date);
  });

  it("returns err for invalid date strings", () => {
    const result = parseDate("not-a-date");
    expect(result.ok).toBe(false);
  });

  it("returns err for empty string", () => {
    const result = parseDate("");
    expect(result.ok).toBe(false);
  });

  it("parsed date has correct year", () => {
    const result = parseDate("2024-06-15");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.getFullYear()).toBe(2024);
  });

  it("infers Result<Date, string> return type", () => {
    const result = parseDate("2024-01-01");
    expectTypeOf(result).toEqualTypeOf<Result<Date, string>>();
  });
});
