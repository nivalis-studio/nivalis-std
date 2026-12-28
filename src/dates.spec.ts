import { afterEach, describe, expect, setSystemTime, test } from 'bun:test';
import {
  getDateFromDeltaDays,
  getDaysSince,
  isInThisMonth,
  isToday,
} from './dates';

afterEach(() => {
  setSystemTime();
});

test('getDaysSince counts full days only', () => {
  setSystemTime(new Date('2026-03-10T12:00:00Z'));

  expect(getDaysSince(new Date('2026-03-05T12:00:00Z'))).toBe(5);
  expect(getDaysSince(new Date('2026-03-05T12:00:01Z'))).toBe(4);
});

test('isToday compares local calendar days', () => {
  setSystemTime(new Date(2026, 2, 10, 12));

  expect(isToday(new Date(2026, 2, 10, 0))).toBe(true);
  expect(isToday(new Date(2026, 2, 9, 23, 59))).toBe(false);
});

test('isInThisMonth checks both the month and the year', () => {
  const date = new Date(2026, 2, 10);

  expect(isInThisMonth(date, 2, 2026)).toBe(true);
  expect(isInThisMonth(date, 3, 2026)).toBe(false);
  expect(isInThisMonth(date, 2, 2025)).toBe(false);
});

describe('getDateFromDeltaDays', () => {
  test('adds and removes days across months, without changing the input', () => {
    const date = new Date(2026, 0, 31, 9, 30);

    expect(getDateFromDeltaDays(date, 1)).toEqual(new Date(2026, 1, 1, 9, 30));
    expect(getDateFromDeltaDays(date, -31)).toEqual(
      new Date(2025, 11, 31, 9, 30),
    );
    expect(date).toEqual(new Date(2026, 0, 31, 9, 30));
  });

  test('lands on the next day when the clocks change', () => {
    const previous = process.env.TZ;

    process.env.TZ = 'Europe/Paris';

    try {
      // 25 October 2026 lasts 25 hours in Paris
      const next = getDateFromDeltaDays(new Date(2026, 9, 25), 1);

      expect([next.getDate(), next.getHours()]).toEqual([26, 0]);
      expect(next.getTime()).toBe(Date.UTC(2026, 9, 25, 23));
    } finally {
      process.env.TZ = previous ?? 'UTC';
    }
  });
});
