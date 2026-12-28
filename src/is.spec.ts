import { expect, test } from 'bun:test';
import { fieldNonNullable, nonNullable } from './is';

test('nonNullable keeps falsy values that are set', () => {
  const values: number[] = [0, null, 1, undefined].filter(nonNullable);

  expect(values).toEqual([0, 1]);
});

test('fieldNonNullable narrows the field', () => {
  type User = { id: number; email?: string | null };
  const users: User[] = [
    { id: 1, email: '' },
    { id: 2, email: null },
    { id: 3 },
  ];
  const emails: string[] = users
    .filter(fieldNonNullable<User, 'email'>('email'))
    .map(user => user.email);

  expect(emails).toEqual(['']);
});
