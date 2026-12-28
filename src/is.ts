/**
 * @example
 * [1, null, 2].filter(nonNullable); // [1, 2]
 */
export const nonNullable = <T>(value: T): value is NonNullable<T> =>
  value !== null && value !== undefined;
