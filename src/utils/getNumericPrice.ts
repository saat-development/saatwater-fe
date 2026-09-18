import type { Product } from '../types/product';
import { formatPrice } from './formatPrice';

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

export function getProductPricing(product: Product) {
  const currentPrice = getNumericPrice(product.price);

  const originalPrice =
    product.originalPrice !== undefined
      ? getNumericPrice(product.originalPrice)
      : undefined;

  const hasDiscount =
    originalPrice !== undefined && originalPrice > currentPrice;

  const discountAmount = hasDiscount ? originalPrice - currentPrice : 0;

  const discountLabel = hasDiscount
    ? product.discountPercentage !== undefined
      ? `${Math.round(product.discountPercentage)}% OFF`
      : `${formatPrice(discountAmount, product.currency)} OFF`
    : '';

  return {
    currentPrice,
    originalPrice: hasDiscount ? originalPrice : undefined,
    discountAmount,
    discountLabel,
    hasDiscount,
  };
}
