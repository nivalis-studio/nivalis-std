import { expect, test } from 'bun:test';
import { httpStatus, isHttpStatusError, isHttpStatusOk } from './http-status';
import type { HttpStatusError, HttpStatusOk } from './http-status';

test('isHttpStatusOk', () => {
  expect(isHttpStatusOk(200)).toBe(true);
  expect(isHttpStatusOk(299)).toBe(false);
  expect(isHttpStatusOk(302)).toBe(false);
  expect(isHttpStatusOk(404)).toBe(false);
});

test('isHttpStatusError', () => {
  expect(isHttpStatusError(httpStatus.tooManyRequests)).toBe(true);
  expect(isHttpStatusError(500)).toBe(true);
  expect(isHttpStatusError(200)).toBe(false);
  expect(isHttpStatusError(499)).toBe(false);
});

test('types split success and error codes', () => {
  const success: HttpStatusOk = httpStatus.created;
  const error: HttpStatusError = httpStatus.notFound;
  // @ts-expect-error 404 is not a success code
  const wrong: HttpStatusOk = 404;

  expect([success, error, wrong]).toEqual([201, 404, 404]);
});
