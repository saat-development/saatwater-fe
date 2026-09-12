export const normalizePhone = (value: string): string => {
  return value.replace(/[\s-]/g, '');
};

export const isValidCambodianPhone = (value: string): boolean => {
  const normalizedPhone = normalizePhone(value);

  return /^(?:0(?:1[0-9]|6[0-9]|7[0-9]|8[0-9]|9[0-9])\d{6,7}|\+855(?:1[0-9]|6[0-9]|7[0-9]|8[0-9]|9[0-9])\d{6,7})$/.test(
    normalizedPhone
  );
};
