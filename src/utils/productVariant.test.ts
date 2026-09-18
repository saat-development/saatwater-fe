import { describe, expect, it } from 'vitest';

import type { ProductVariant } from '../types/product';
import { pickDefaultVariant } from './productVariant';

const createVariant = (
  overrides: Partial<ProductVariant> = {}
): ProductVariant => ({
  id: 'variant-001',
  name: 'Test Variant',
  price: 100,
  isDefault: false,
  isActive: true,
  ...overrides,
});

describe('pickDefaultVariant', () => {
  it('should return undefined when variants is undefined', () => {
    expect(pickDefaultVariant(undefined)).toBeUndefined();
  });

  it('should return undefined when variants is an empty array', () => {
    expect(pickDefaultVariant([])).toBeUndefined();
  });

  it('should return the variant marked isDefault', () => {
    const variants = [
      createVariant({ id: 'variant-001' }),
      createVariant({ id: 'variant-002', isDefault: true }),
      createVariant({ id: 'variant-003' }),
    ];

    const result = pickDefaultVariant(variants);

    expect(result?.id).toBe('variant-002');
  });

  it('should return the first active variant when none is marked isDefault', () => {
    const variants = [
      createVariant({ id: 'variant-001', isActive: false }),
      createVariant({ id: 'variant-002', isActive: true }),
      createVariant({ id: 'variant-003', isActive: true }),
    ];

    const result = pickDefaultVariant(variants);

    expect(result?.id).toBe('variant-002');
  });

  it('should return the first variant when none is default or active', () => {
    const variants = [
      createVariant({ id: 'variant-001', isActive: false }),
      createVariant({ id: 'variant-002', isActive: false }),
    ];

    const result = pickDefaultVariant(variants);

    expect(result?.id).toBe('variant-001');
  });

  it('should prefer an active variant over an inactive isDefault variant', () => {
    const variants = [
      createVariant({ id: 'variant-001', isActive: true }),
      createVariant({ id: 'variant-002', isDefault: true, isActive: false }),
    ];

    const result = pickDefaultVariant(variants);

    expect(result?.id).toBe('variant-001');
  });

  it('should prefer isDefault when both it and another variant are active', () => {
    const variants = [
      createVariant({ id: 'variant-001', isActive: true }),
      createVariant({ id: 'variant-002', isDefault: true, isActive: true }),
    ];

    const result = pickDefaultVariant(variants);

    expect(result?.id).toBe('variant-002');
  });

  it('should fall back to the inactive isDefault variant when no variant is active', () => {
    const variants = [
      createVariant({ id: 'variant-001', isActive: false }),
      createVariant({
        id: 'variant-002',
        isDefault: true,
        isActive: false,
      }),
    ];

    const result = pickDefaultVariant(variants);

    expect(result?.id).toBe('variant-002');
  });
});
