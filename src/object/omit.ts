export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[]
): Omit<T, K> {
  const result = { ...obj } as Record<PropertyKey, unknown>;
  for (const key of keys) {
    delete result[key];
  }
  return result as Omit<T, K>;
}
