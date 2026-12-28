import { describe, expect, test } from 'bun:test';
import { generateId, generateRandomChar } from './id';

const DEFAULT_ID = /^[\w-]{21}$/;
const READABLE_CODE = /^[1-9AC-FHJ-NPRT-Y]{1000}$/;

describe('generateId', () => {
  test('returns the requested size, 21 by default', () => {
    expect(generateId()).toMatch(DEFAULT_ID);
    expect(generateId(10)).toHaveLength(10);
    expect(generateId(0)).toBe('');
  });

  test('uses every character of the alphabet and nothing else', () => {
    expect(new Set(generateId(1000, 'abc'))).toEqual(new Set('abc'));
  });

  test('does not repeat', () => {
    const ids = Array.from({ length: 1000 }, () => generateId());

    expect(new Set(ids).size).toBe(1000);
  });
});

test('generateRandomChar avoids look-alike characters', () => {
  expect(generateRandomChar()).toHaveLength(6);
  expect(generateRandomChar(1000)).toMatch(READABLE_CODE);
});
