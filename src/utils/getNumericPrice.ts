export const getNumericPrice = (price: string | number | undefined): number => {
  if (typeof price === 'number') {
    return price;
  }

  if (!price) {
    return 0;
  }

  const numericPrice = Number(String(price).replace(/[^0-9.-]+/g, ''));

  return Number.isFinite(numericPrice) ? numericPrice : 0;
};
