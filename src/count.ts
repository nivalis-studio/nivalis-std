const compact = new Intl.NumberFormat('en', {
  notation: 'compact',
  minimumSignificantDigits: 3,
  maximumSignificantDigits: 3,
  maximumFractionDigits: 0,
  roundingPriority: 'morePrecision',
  useGrouping: false,
});

const SUFFIX = /[KMBT]$/;

/**
 * Shortens numbers from 10 000 up to three significant digits.
 * @example
 * toHumanCount(9999); // '9999'
 * toHumanCount(12_345); // '12.3 K'
 */
export const toHumanCount = (val = 0): string =>
  val >= 10_000 ? compact.format(val).replace(SUFFIX, ' $&') : String(val);
