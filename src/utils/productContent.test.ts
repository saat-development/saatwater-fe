import { describe, expect, it } from 'vitest';

import type { ProductTranslationKey } from '../types/productTranslation';
import {
  getProductContentKey,
  getProductContentKeyForProduct,
} from './productContent';

describe('getProductContentKey', () => {
  const expectedMappings: Record<string, ProductTranslationKey> = {
    'product-001': 'product001',
    'product-002': 'product002',
    'product-003': 'product003',
    'product-004': 'product004',
    'product-005': 'product005',
    'product-006': 'product006',
    'product-007': 'product007',
    'product-008': 'product008',
    'product-009': 'product009',
    'product-010': 'product010',
    'product-011': 'product011',
    'product-012': 'product012',
  };

  it.each(Object.entries(expectedMappings))(
    'maps %s to %s',
    (productId, expectedKey) => {
      expect(getProductContentKey(productId)).toBe(expectedKey);
    }
  );

  it('returns undefined for an unknown product ID', () => {
    expect(getProductContentKey('unknown-product')).toBeUndefined();
  });
});

describe('getProductContentKeyForProduct', () => {
  it('maps a known product ID when the product is a mock fallback', () => {
    expect(
      getProductContentKeyForProduct({
        id: 'product-001',
        isMockFallback: true,
      })
    ).toBe('product001');
  });

  it('returns undefined for a known product ID when the product is not a mock fallback', () => {
    expect(
      getProductContentKeyForProduct({
        id: 'product-001',
        isMockFallback: false,
      })
    ).toBeUndefined();
  });

  it('returns undefined for a known product ID when isMockFallback is not set', () => {
    expect(
      getProductContentKeyForProduct({ id: 'product-001' })
    ).toBeUndefined();
  });

  it('returns undefined for an unknown product ID even when it is a mock fallback', () => {
    expect(
      getProductContentKeyForProduct({
        id: 'unknown-product',
        isMockFallback: true,
      })
    ).toBeUndefined();
  });
});
