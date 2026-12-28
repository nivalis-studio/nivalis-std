const MS_IN_DAY = 86_400_000;

/** Number of full 24-hour periods elapsed since `date`. */
export const getDaysSince = (date: Date): number =>
  Math.floor((Date.now() - date.getTime()) / MS_IN_DAY);

/** Whether `date` is today, in the local time zone. */
export const isToday = (date: Date): boolean =>
  new Date().toDateString() === date.toDateString();

/** Whether `date` is in the given month (0-11, like `Date#getMonth`) and year. */
export const isInThisMonth = (
  date: Date,
  month: number,
  year: number,
): boolean => date.getMonth() === month && date.getFullYear() === year;

/**
 * Adds calendar days to a date, or removes them when `numberDays` is negative.
 * Keeps the local time of day when the clocks change in between.
 */
export const getDateFromDeltaDays = (date: Date, numberDays: number): Date => {
  const result = new Date(date);

  result.setDate(result.getDate() + numberDays);

  return result;
};
