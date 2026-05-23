# typed-toolkit

> Utility functions with types that don't lie.

A TypeScript utility library where every function's return type is exactly what your IDE should infer — no `any`, no casts, no surprises.

## Install

```sh
npm install @copper.teapot.ferret/typed-toolkit
```

## What makes this different

Most utility libs return `Record<string, unknown>` where they could return the exact subtype. This library uses generics, mapped types, and conditional types so the compiler knows the answer before you do.

```ts
import { pick } from "typed-toolkit";

const user = { id: 1, name: "Alice", password: "secret" };
const safe = pick(user, ["id", "name"]);
//    ^? { id: number; name: string }  ← not Record<string, unknown>
```

## API

### Object

#### `pick<T, K>(obj, keys)` → `Pick<T, K>`

```ts
pick({ a: 1, b: "x", c: true }, ["a", "b"]);
// { a: 1, b: "x" }  typed as { a: number; b: string }
```

#### `omit<T, K>(obj, keys)` → `Omit<T, K>`

```ts
omit({ a: 1, b: 2, c: 3 }, ["b", "c"]);
// { a: 1 }  typed as { a: number }
```

#### `mapValues<K, V, U>(obj, fn)` → `Record<K, U>`

```ts
mapValues({ a: 1, b: 2 }, (v) => v * 10);
// { a: 10, b: 20 }  typed as Record<"a" | "b", number>
```

### Array

#### `chunk<T>(arr, size)` → `T[][]`

```ts
chunk([1, 2, 3, 4, 5], 2);
// [[1, 2], [3, 4], [5]]
```

#### `unique<T>(arr)` → `T[]`

```ts
unique([1, 2, 2, 3, 1]);
// [1, 2, 3]
```

#### `uniqueBy<T, K>(arr, fn)` → `T[]`

```ts
uniqueBy([{ id: 1, v: "a" }, { id: 1, v: "b" }, { id: 2, v: "c" }], (x) => x.id);
// [{ id: 1, v: "a" }, { id: 2, v: "c" }]
```

#### `groupBy<T, K>(arr, fn)` → `Partial<Record<K, T[]>>`

```ts
groupBy(["one", "two", "three"], (s) => s.length);
// { 3: ["one", "two"], 5: ["three"] }
```

#### `partition<T, U>(arr, predicate)` → `[U[], Exclude<T, U>[]]`

With a type predicate, the two halves are narrowed automatically:

```ts
type Animal = { kind: "dog" } | { kind: "cat" };
const isDog = (a: Animal): a is { kind: "dog" } => a.kind === "dog";

const [dogs, cats] = partition(animals, isDog);
//     ^? { kind: "dog" }[]   ^? { kind: "cat" }[]
```

### Parsing (returns `Result<T, E>`, never throws)

```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
```

#### `parseJSON<T>(str)` → `Result<T, string>`

```ts
const result = parseJSON<{ name: string }>('{"name":"Alice"}');
if (result.ok) console.log(result.value.name); // "Alice"
```

#### `parseNumber(str)` → `Result<number, string>`

```ts
parseNumber("3.14"); // { ok: true, value: 3.14 }
parseNumber("abc");  // { ok: false, error: '"abc" is not a valid number' }
```

#### `parseDate(str)` → `Result<Date, string>`

```ts
parseDate("2024-01-15"); // { ok: true, value: Date }
parseDate("nope");       // { ok: false, error: '"nope" is not a valid date' }
```

### Predicates

#### `isNonNull<T>(value)` → `value is NonNullable<T>`

```ts
const nums = [1, null, 2, undefined, 3].filter(isNonNull);
//    ^? number[]
```

#### `isDefined<T>(value)` → `value is T`

```ts
const strs = ["a", undefined, "b"].filter(isDefined);
//    ^? string[]
```

### String

#### `capitalize<T extends string>(str)` → `Capitalize<T>`

```ts
capitalize("hello");
// "Hello"  typed as Capitalize<"hello">
```

## Architecture decisions

**ADR-001 — Type tests alongside runtime tests.** Every function has both Vitest runtime tests and `expect-type` type-level assertions. A function can pass all runtime tests and still have wrong types; `expect-type` catches that at compile time.

**ADR-002 — `tsup` as bundler.** Ships ESM + CJS from a single config. Consumers on both module systems get correct types via the `exports` field.

**ADR-003 — `Result<T, E>` instead of exceptions.** Fallible functions return a tagged union that forces the caller to handle the error branch. No silent swallows, no unchecked exceptions.

## License

MIT
