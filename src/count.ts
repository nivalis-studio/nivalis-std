const SCALES = [
  [10 ** 12, 'T'],
  [10 ** 9, 'B'],
  [10 ** 6, 'M'],
  [10 ** 3, 'K'],
] as const;

/**
 * Shortens numbers from 10 000 up to three significant digits.
 * @example
 * toHumanCount(9999); // '9999'
 * toHumanCount(12_345); // '12.3 K'
 */
export const toHumanCount = (val = 0): string => {
  if (val >= 10_000) {
    for (const [scale, suffix] of SCALES) {
      const scaled = val / scale;

      // From 999.5, three digits round up to the next scale
      if (scaled >= 0.9995) {
        const digits =
          scaled < 999.5 ? scaled.toPrecision(3) : Math.round(scaled);

        return `${digits} ${suffix}`;
      }
    }
  }

  return String(val);
};
