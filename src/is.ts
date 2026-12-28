/**
 * @example
 * [1, null, 2].filter(nonNullable); // [1, 2]
 */
export const nonNullable = <T>(value: T): value is NonNullable<T> =>
  value !== null && value !== undefined;

/**
 * Builds a filter that keeps the objects whose `field` is set.
 * @example
 * users.filter(fieldNonNullable('email'));
 */
export const fieldNonNullable =
  <Rec, Key extends keyof Rec>(field: Key) =>
  (
    value: Rec | null | undefined,
  ): value is Rec & { [K in Key]-?: NonNullable<Rec[K]> } =>
    nonNullable(value?.[field]);
