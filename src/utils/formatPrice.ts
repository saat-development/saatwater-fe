/** Matches ISO 4217 currency codes, e.g. "USD", "KHR". */
const VALID_CURRENCY_CODE = /^[A-Za-z]{3}$/;

export const formatPrice = (
  price: number,
  currency: string = 'USD'
): string => {
  const currencyCode = VALID_CURRENCY_CODE.test(currency) ? currency : 'USD';

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  } catch {
    // Intl.NumberFormat can still reject a well-formed but unknown
    // currency code (e.g. not a real ISO 4217 code) — fall back to USD
    // rather than let a malformed backend value break the page.
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  }
};
