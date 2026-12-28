import { expect, test } from 'bun:test';
import { nonNullable } from './is';

test('nonNullable keeps falsy values that are set', () => {
  const values: number[] = [0, null, 1, undefined].filter(nonNullable);

  expect(values).toEqual([0, 1]);
});
