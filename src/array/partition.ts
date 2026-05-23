export function partition<T, U extends T>(
  arr: readonly T[],
  predicate: (item: T) => item is U
): [U[], Exclude<T, U>[]];
export function partition<T>(
  arr: readonly T[],
  predicate: (item: T) => boolean
): [T[], T[]];
export function partition<T>(
  arr: readonly T[],
  predicate: (item: T) => boolean
): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  for (const item of arr) {
    if (predicate(item)) {
      pass.push(item);
    } else {
      fail.push(item);
    }
  }
  return [pass, fail];
}
