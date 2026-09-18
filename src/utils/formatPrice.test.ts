import { describe, expect, it } from 'vitest';

import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('formats USD whole numbers with two decimal places', () => {
    expect(formatPrice(1500, 'USD')).toBe('$1,500.00');
  });

  it('formats USD zero correctly', () => {
    expect(formatPrice(0, 'USD')).toBe('$0.00');
  });

  it('formats USD decimal prices correctly', () => {
    expect(formatPrice(1500.5, 'USD')).toBe('$1,500.50');
  });

  it('rounds USD prices to two decimal places', () => {
    expect(formatPrice(1500.567, 'USD')).toBe('$1,500.57');
  });

  it('formats large USD numbers with commas', () => {
    expect(formatPrice(1500000, 'USD')).toBe('$1,500,000.00');
  });

  it('formats negative USD prices correctly', () => {
    expect(formatPrice(-1500, 'USD')).toBe('-$1,500.00');
  });

  it('defaults to USD when currency is not provided', () => {
    expect(formatPrice(1500)).toBe('$1,500.00');
  });

  it('falls back to USD when currency is malformed', () => {
    expect(formatPrice(1500, 'US$')).toBe('$1,500.00');
  });

  it('falls back to USD when currency is an empty string', () => {
    expect(formatPrice(1500, '')).toBe('$1,500.00');
  });

  it('does not throw for a well-formed but unrecognized currency code', () => {
    expect(() => formatPrice(1500, 'XXX')).not.toThrow();
  });
});
