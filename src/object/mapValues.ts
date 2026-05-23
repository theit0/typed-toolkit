export function mapValues<K extends string, V, U>(
  obj: Record<K, V>,
  fn: (value: V, key: K) => U
): Record<K, U> {
  const result = {} as Record<K, U>;
  // Object.keys returns string[], not K[] — cast is safe because obj is Record<K, V>
  for (const key of Object.keys(obj) as K[]) {
    result[key] = fn((obj as Record<string, V>)[key], key);
  }
  return result;
}
