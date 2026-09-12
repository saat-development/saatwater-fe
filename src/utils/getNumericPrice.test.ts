import { describe, expect, it } from 'vitest';
import { getNumericPrice } from './getNumericPrice';

describe('getNumericPrice', () => {
  it('returns a number unchanged', () => {
    expect(getNumericPrice(1500)).toBe(1500);
  });

  it('returns zero for zero', () => {
    expect(getNumericPrice(0)).toBe(0);
  });

  it('converts a dollar price string to a number', () => {
    expect(getNumericPrice('$1,500')).toBe(1500);
  });

  it('converts a price string with decimal places', () => {
    expect(getNumericPrice('$1,500.50')).toBe(1500.5);
  });

  it('converts a price string without a currency symbol', () => {
    expect(getNumericPrice('1700')).toBe(1700);
  });

  it('handles a price string with extra text', () => {
    expect(getNumericPrice('USD $1,500')).toBe(1500);
  });

  it('returns zero for an empty string', () => {
    expect(getNumericPrice('')).toBe(0);
  });

  it('returns zero for undefined', () => {
    expect(getNumericPrice(undefined)).toBe(0);
  });

  it('returns zero for an invalid price string', () => {
    expect(getNumericPrice('invalid')).toBe(0);
  });

  it('handles negative prices', () => {
    expect(getNumericPrice('-$50')).toBe(-50);
  });
});
