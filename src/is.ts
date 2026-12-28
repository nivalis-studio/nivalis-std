/**
 * Whether `value` is neither `null` nor `undefined`.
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
  <Rec extends { [key: string]: unknown }, Key extends keyof Rec>(field: Key) =>
  (
    value: Rec,
  ): value is NonNullable<
    Rec & {
      [K in Key]-?: Exclude<NonNullable<Rec[K]>, undefined>;
    }
  > =>
    nonNullable(value?.[field]);
