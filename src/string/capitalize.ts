export function capitalize<T extends string>(str: T): Capitalize<T> {
  if (str.length === 0) return str as Capitalize<T>;
  return (str.charAt(0).toUpperCase() + str.slice(1)) as Capitalize<T>;
}
