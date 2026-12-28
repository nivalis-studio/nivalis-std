import { expect, test } from 'bun:test';
import { toHumanCount } from './count';

test.each([
  [0, '0'],
  [9999, '9999'],
  [10_000, '10.0 K'],
  [999_499, '999 K'],
  [999_500, '1.00 M'],
  [999_999, '1.00 M'],
  [1_000_000, '1.00 M'],
  [1_000_000_000, '1.00 B'],
  [10_000_000_000_000, '10.0 T'],
  [1_234_000_000_000_000, '1234 T'],
])('toHumanCount(%d) returns %j', (value, text) => {
  expect(toHumanCount(value)).toBe(text);
});
