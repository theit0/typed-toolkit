import { describe, expect, it } from "vitest";
import { expectTypeOf } from "expect-type";
import { partition } from "../../src/array/partition.js";

type Dog = { kind: "dog"; name: string };
type Cat = { kind: "cat"; name: string };
type Animal = Dog | Cat;

const isDog = (a: Animal): a is Dog => a.kind === "dog";

describe("partition", () => {
  it("splits array into two groups at runtime", () => {
    const [evens, odds] = partition([1, 2, 3, 4, 5], (n) => n % 2 === 0);
    expect(evens).toEqual([2, 4]);
    expect(odds).toEqual([1, 3, 5]);
  });

  it("handles all passing predicate", () => {
    const [pass, fail] = partition([2, 4, 6], (n) => n % 2 === 0);
    expect(pass).toEqual([2, 4, 6]);
    expect(fail).toEqual([]);
  });

  it("handles empty input", () => {
    const [a, b] = partition<number>([], () => true);
    expect(a).toEqual([]);
    expect(b).toEqual([]);
  });

  it("narrows types with a type predicate", () => {
    const animals: Animal[] = [
      { kind: "dog", name: "Rex" },
      { kind: "cat", name: "Whiskers" },
      { kind: "dog", name: "Buddy" },
    ];
    const [dogs, cats] = partition(animals, isDog);
    expectTypeOf(dogs).toEqualTypeOf<Dog[]>();
    expectTypeOf(cats).toEqualTypeOf<Cat[]>();
  });

  it("returns [T[], T[]] for boolean predicate", () => {
    const [a, b] = partition([1, 2, 3], (n) => n > 1);
    expectTypeOf(a).toEqualTypeOf<number[]>();
    expectTypeOf(b).toEqualTypeOf<number[]>();
  });
});
