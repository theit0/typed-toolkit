export function chunk<T>(arr: readonly T[], size: number): T[][] {
  if (size <= 0) throw new RangeError(`chunk size must be > 0, got ${size}`);
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
