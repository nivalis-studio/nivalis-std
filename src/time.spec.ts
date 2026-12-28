import { afterEach, expect, setSystemTime, test } from 'bun:test';
import { parseMs, since } from './time';

afterEach(() => {
  setSystemTime();
});

test.each([
  [125, '125 ms'],
  [999.6, '1.000 sec'],
  [1100, '1.100 sec'],
  [4999, '4.999 sec'],
  [4999.9, '5 sec'],
  [59_999, '59 sec'],
  [60_000, '1m0s'],
  [3_599_000, '59m59s'],
  [5_400_000, '1h30m'],
  [86_400_000, '24h'],
  [129_600_000, '36h'],
  [172_800_000, '2 days'],
])('parseMs(%d) returns %j', (ms, text) => {
  expect(parseMs(ms)).toBe(text);
});

test('since', () => {
  setSystemTime(new Date(3_600_000));

  expect(since(0)).toBe('1h0m');
  expect(since(0, 60_000)).toBe('1m0s');
});
