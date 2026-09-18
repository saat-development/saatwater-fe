import { describe, expect, it } from 'vitest';

import type { Product } from '../types/product';
import { getProductPricing } from './getNumericPrice';

type ProductPricingInput = Omit<Partial<Product>, 'price'> & {
  price?: string | number;
};

const createProduct = (overrides: ProductPricingInput = {}): Product =>
  ({
    id: 'product-001',
    name: 'Test Product',
    price: 100,
    currency: 'USD',
    ...overrides,
  }) as Product;

describe('getProductPricing', () => {
  it('should return the current price as a number', () => {
    const product = createProduct({
      price: 1500,
    });

    const result = getProductPricing(product);

    expect(result.currentPrice).toBe(1500);
  });

  it('should convert a string price to a number', () => {
    const product = createProduct({
      price: '$1,500',
    });

    const result = getProductPricing(product);

    expect(result.currentPrice).toBe(1500);
  });

  it('should return 0 when price is undefined', () => {
    const product = createProduct({
      price: undefined,
    });

    const result = getProductPricing(product);

    expect(result.currentPrice).toBe(0);
  });

  it('should calculate discount from originalPrice and current price', () => {
    const product = createProduct({
      price: 900,
      originalPrice: 1000,
    });

    const result = getProductPricing(product);

    expect(result.currentPrice).toBe(900);
    expect(result.originalPrice).toBe(1000);
    expect(result.discountAmount).toBe(100);
    expect(result.hasDiscount).toBe(true);
    expect(result.discountLabel).toBe('$100.00 OFF');
  });

  it('should use discountPercentage when available', () => {
    const product = createProduct({
      price: 900,
      originalPrice: 1000,
      discountPercentage: 10,
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(100);
    expect(result.hasDiscount).toBe(true);
    expect(result.discountLabel).toBe('10% OFF');
  });

  it('should format the discount using the product currency', () => {
    const product = createProduct({
      price: 900,
      originalPrice: 1000,
      currency: 'USD',
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(100);
    expect(result.hasDiscount).toBe(true);
    expect(result.discountLabel).toBe('$100.00 OFF');
  });

  it('should not show a discount when only discount amount is provided', () => {
    const product = createProduct({
      price: 900,
      discount: 100,
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(0);
    expect(result.hasDiscount).toBe(false);
    expect(result.discountLabel).toBe('');
  });

  it('should not show a discount when originalPrice is equal to current price', () => {
    const product = createProduct({
      price: 1000,
      originalPrice: 1000,
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(0);
    expect(result.hasDiscount).toBe(false);
    expect(result.discountLabel).toBe('');
  });

  it('should not show a discount when originalPrice is lower than current price', () => {
    const product = createProduct({
      price: 1000,
      originalPrice: 900,
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(0);
    expect(result.hasDiscount).toBe(false);
    expect(result.discountLabel).toBe('');
  });

  it('should not show a discount when no discount information exists', () => {
    const product = createProduct({
      price: 1000,
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(0);
    expect(result.hasDiscount).toBe(false);
    expect(result.discountLabel).toBe('');
  });

  it('should handle formatted price strings correctly', () => {
    const product = createProduct({
      price: '$1,350',
      originalPrice: 1500,
    });

    const result = getProductPricing(product);

    expect(result.currentPrice).toBe(1350);
    expect(result.originalPrice).toBe(1500);
    expect(result.discountAmount).toBe(150);
    expect(result.hasDiscount).toBe(true);
    expect(result.discountLabel).toBe('$150.00 OFF');
  });

  it('should not show a discount when discountPercentage exists without originalPrice', () => {
    const product = createProduct({
      price: 900,
      discountPercentage: 10,
    });

    const result = getProductPricing(product);

    expect(result.discountAmount).toBe(0);
    expect(result.hasDiscount).toBe(false);
    expect(result.discountLabel).toBe('');
  });
});
