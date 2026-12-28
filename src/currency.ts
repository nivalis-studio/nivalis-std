import type { CurrencyCode } from './currency-code';

export type Currency = {
  amount: string | number;
  currencyCode: CurrencyCode;
};

/**
 * Formats an amount of money for display.
 * `disableCents` hides the decimals when the total is a whole number.
 * @example
 * formatPrice({ amount: '10.5', currencyCode: 'EUR' }); // '10,50 €'
 */
export const formatPrice = (
  { amount, currencyCode }: Currency,
  locale = 'fr',
  quantity = 1,
  disableCents = false,
): string => {
  const price = typeof amount === 'number' ? amount : Number.parseFloat(amount);

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    trailingZeroDisplay: disableCents ? 'stripIfInteger' : 'auto',
  }).format(price * quantity);
};
