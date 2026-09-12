import { describe, expect, it } from 'vitest';
import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('formats a whole number with two decimal places', () => {
    expect(formatPrice(1500)).toBe('$1,500.00');
  });

  it('formats zero correctly', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('formats decimal prices correctly', () => {
    expect(formatPrice(1500.5)).toBe('$1,500.50');
  });

  it('rounds prices to two decimal places', () => {
    expect(formatPrice(1500.567)).toBe('$1,500.57');
  });

  it('formats large numbers with commas', () => {
    expect(formatPrice(1234567.89)).toBe('$1,234,567.89');
  });

  it('formats negative prices correctly', () => {
    expect(formatPrice(-50)).toBe('$-50.00');
  });
});
