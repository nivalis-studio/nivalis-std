const URL_ALPHABET =
  'useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict';

/**
 * Generates a random id from a cryptographically secure source.
 * `size` is limited to 16 384 characters by `crypto.getRandomValues`.
 * @example
 * generateId(); // 'V1StGXR8_Z5jdHi6B-myT'
 * generateId(4, '0123456789'); // '4071'
 */
export const generateId = (
  size = 21,
  alphabet: string = URL_ALPHABET,
): string =>
  // 32-bit values keep the modulo bias negligible for any realistic alphabet
  Array.from(
    crypto.getRandomValues(new Uint32Array(size)),
    value => alphabet[value % alphabet.length],
  ).join('');

/**
 * Generates a short code without look-alike characters such as `0` and `O`.
 * @example
 * generateRandomChar(); // '3N4J8A'
 */
export const generateRandomChar = (len = 6): string =>
  generateId(len, '123456789ACEFHJKLMNPRTUVWXY');
