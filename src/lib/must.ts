/** Returns the value, or throws a clear error when it is unexpectedly missing. */
export function must<T>(value: T, what = 'value'): NonNullable<T> {
  if (value === null || value === undefined) throw new Error(`Missing ${what}`)
  return value
}
