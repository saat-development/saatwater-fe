import type { Location } from '../types/location';

export const normalizeText = (value: unknown): string => {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '');
};

export const isSaatWaterVending = (
  vending: Location['vendings'][number]
): boolean => {
  return normalizeText(vending.type) === 'saatwater';
};

export const getSaatWaterVending = (
  location: Location
): Location['vendings'][number] | undefined => {
  return location.vendings?.find(isSaatWaterVending);
};

export const getSaatWaterService = (location: Location) => {
  return location.services?.find((service) => {
    const serviceCode = normalizeText(service.code);
    const serviceName = normalizeText(service.name);

    return serviceCode === 'saatwater' || serviceName === 'saatwater';
  });
};

export const isWaterAvailable = (location: Location): boolean => {
  return getSaatWaterService(location)?.available === true;
};

export const getOpeningHours = (location: Location): string => {
  const businessHours = location.businessHours;

  if (businessHours?.open24h) {
    return 'Open 24 hours';
  }

  if (businessHours?.openTime && businessHours?.closeTime) {
    return `${businessHours.openTime.slice(0, 5)} - ${businessHours.closeTime.slice(0, 5)}`;
  }

  return '';
};

export const isMachineOperational = (
  vending: Location['vendings'][number] | undefined
): boolean => {
  const statusCode = normalizeText(vending?.status?.code);

  return (
    statusCode === '1' ||
    statusCode === 'online' ||
    statusCode === 'active' ||
    statusCode === 'operational' ||
    statusCode === 'available'
  );
};

const ALLOWED_PAYMENT_METHODS = ['khqr', 'cash'];

export const getVisiblePaymentMethods = (location: Location) => {
  return (
    location.paymentMethods?.filter((payment) => {
      if (!payment.enabled) {
        return false;
      }

      const paymentName = normalizeText(payment.name);
      const paymentCode = normalizeText(payment.code);

      return (
        ALLOWED_PAYMENT_METHODS.includes(paymentName) ||
        ALLOWED_PAYMENT_METHODS.includes(paymentCode)
      );
    }) ?? []
  );
};
