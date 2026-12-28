import { expect, test } from 'bun:test';
import { slugify } from './slugify';

test.each([
  ['hello', 'hello'],
  ['  Hello   World  ', 'hello-world'],
  ["Bonsoir l'Amérique !", 'bonsoir-lamerique'],
  ['Thé & Café', 'the-cafe'],
  ['--snake_case--', 'snake_case'],
  ['Œuvre, Ægir, Straße', 'oeuvre-aegir-strasse'],
  ['', ''],
])('slugify(%j) returns %j', (text, slug) => {
  expect(slugify(text)).toBe(slug);
});
