import { describe, expect, it } from 'vitest';

import { isValidCambodianPhone, normalizePhone } from './phoneValidation';

describe('normalizePhone', () => {
  it('removes spaces from a phone number', () => {
    expect(normalizePhone('012 345 678')).toBe('012345678');
  });

  it('removes hyphens from a phone number', () => {
    expect(normalizePhone('012-345-678')).toBe('012345678');
  });

  it('removes both spaces and hyphens', () => {
    expect(normalizePhone('012-345 678')).toBe('012345678');
  });

  it('keeps an already normalized phone number unchanged', () => {
    expect(normalizePhone('012345678')).toBe('012345678');
  });
});

describe('isValidCambodianPhone', () => {
  it('accepts a valid Cambodian phone number starting with 01', () => {
    expect(isValidCambodianPhone('012345678')).toBe(true);
  });

  it('accepts a valid Cambodian phone number starting with 06', () => {
    expect(isValidCambodianPhone('067345678')).toBe(true);
  });

  it('accepts a valid Cambodian phone number starting with 07', () => {
    expect(isValidCambodianPhone('077345678')).toBe(true);
  });

  it('accepts a valid Cambodian phone number starting with 08', () => {
    expect(isValidCambodianPhone('088345678')).toBe(true);
  });

  it('accepts a valid Cambodian phone number starting with 09', () => {
    expect(isValidCambodianPhone('097345678')).toBe(true);
  });

  it('accepts a phone number with spaces', () => {
    expect(isValidCambodianPhone('012 345 678')).toBe(true);
  });

  it('accepts a phone number with hyphens', () => {
    expect(isValidCambodianPhone('012-345-678')).toBe(true);
  });

  it('accepts a valid international +855 number', () => {
    expect(isValidCambodianPhone('+85512345678')).toBe(true);
  });

  it('accepts an international number with spaces', () => {
    expect(isValidCambodianPhone('+855 12 345 678')).toBe(true);
  });

  it('accepts an international number with hyphens', () => {
    expect(isValidCambodianPhone('+855-12-345-678')).toBe(true);
  });

  it('rejects an empty string', () => {
    expect(isValidCambodianPhone('')).toBe(false);
  });

  it('rejects whitespace only', () => {
    expect(isValidCambodianPhone('   ')).toBe(false);
  });

  it('rejects arbitrary text', () => {
    expect(isValidCambodianPhone('hello')).toBe(false);
  });

  it('rejects text mixed with numbers', () => {
    expect(isValidCambodianPhone('abc012345678')).toBe(false);
  });

  it('rejects a number that is too short', () => {
    expect(isValidCambodianPhone('01234567')).toBe(false);
  });

  it('rejects a number that is too long', () => {
    expect(isValidCambodianPhone('01234567890')).toBe(false);
  });

  it('rejects an invalid Cambodian prefix', () => {
    expect(isValidCambodianPhone('052345678')).toBe(false);
  });

  it('rejects a number containing letters', () => {
    expect(isValidCambodianPhone('01234abcd')).toBe(false);
  });

  it('rejects a number with unsupported special characters', () => {
    expect(isValidCambodianPhone('012@345@678')).toBe(false);
  });
});
