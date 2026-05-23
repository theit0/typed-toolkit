export function groupBy<T, K extends PropertyKey>(
  arr: readonly T[],
  fn: (item: T) => K
): Partial<Record<K, T[]>> {
  const result = {} as Partial<Record<K, T[]>>;
  for (const item of arr) {
    const key = fn(item);
    const group = result[key];
    if (group) {
      group.push(item);
    } else {
      result[key] = [item];
    }
  }
  return result;
}
