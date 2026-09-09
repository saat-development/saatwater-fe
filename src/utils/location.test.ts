import { describe, expect, it } from 'vitest';

import type { Location } from '../types/location';

import {
  getOpeningHours,
  getSaatWaterService,
  getSaatWaterVending,
  getVisiblePaymentMethods,
  isMachineOperational,
  isSaatWaterVending,
  isWaterAvailable,
  normalizeText,
} from './location';

const createLocation = (overrides: Partial<Location> = {}): Location => ({
  id: 1,
  regionId: 1,

  province: {
    id: 1,
    name: 'Phnom Penh',
    code: 'PP',
    localName: 'ភ្នំពេញ',
  },

  coordinates: {
    latitude: 11.5564,
    longitude: 104.9282,
  },

  address: 'Phnom Penh',

  statuses: {
    store: 'active',
    owner: 'active',
  },

  storeDetail: 'SAAT Water',

  titles: {
    kh: 'សាត វ៉តធ័រ',
    en: 'SAAT Water',
  },

  services: [],

  businessHours: {
    open24h: false,
    openTime: '',
    closeTime: '',
    note: '',
  },

  paymentMethods: [],

  vendings: [],

  serviceAvailable: true,
  qualityWaterCheck: true,
  imageUrl: '',

  ...overrides,
});

describe('normalizeText', () => {
  it('removes spaces, hyphens, and underscores', () => {
    expect(normalizeText(' SAAT Water ')).toBe('saatwater');
    expect(normalizeText('SAAT-Water')).toBe('saatwater');
    expect(normalizeText('SAAT_Water')).toBe('saatwater');
  });

  it('converts text to lowercase', () => {
    expect(normalizeText('SAAT WATER')).toBe('saatwater');
  });

  it('handles null and undefined', () => {
    expect(normalizeText(null)).toBe('');
    expect(normalizeText(undefined)).toBe('');
  });
});

describe('isSaatWaterVending', () => {
  it('returns true for SAAT Water vending', () => {
    const vending = {
      type: 'SAAT Water',
      id: 1,
      code: 'SW001',
      boardId: 'BOARD001',
      status: {
        code: '1',
        label: 'Online',
      },
      online: {
        code: '1',
        label: 'Online',
      },
    };

    expect(isSaatWaterVending(vending)).toBe(true);
  });

  it('handles different formatting', () => {
    const vending = {
      type: 'saat-water',
      id: 1,
      code: 'SW001',
      boardId: 'BOARD001',
      status: {
        code: '1',
        label: 'Online',
      },
      online: {
        code: '1',
        label: 'Online',
      },
    };

    expect(isSaatWaterVending(vending)).toBe(true);
  });

  it('returns false for another vending type', () => {
    const vending = {
      type: 'Other Water',
      id: 1,
      code: 'OW001',
      boardId: 'BOARD001',
      status: {
        code: '1',
        label: 'Online',
      },
      online: {
        code: '1',
        label: 'Online',
      },
    };

    expect(isSaatWaterVending(vending)).toBe(false);
  });
});

describe('getSaatWaterVending', () => {
  it('returns the SAAT Water vending', () => {
    const saatWaterVending = {
      type: 'SAAT Water',
      id: 1,
      code: 'SW001',
      boardId: 'BOARD001',
      status: {
        code: '1',
        label: 'Online',
      },
      online: {
        code: '1',
        label: 'Online',
      },
    };

    const location = createLocation({
      vendings: [saatWaterVending],
    });

    expect(getSaatWaterVending(location)).toEqual(saatWaterVending);
  });

  it('returns undefined when no SAAT Water vending exists', () => {
    const location = createLocation({
      vendings: [],
    });

    expect(getSaatWaterVending(location)).toBeUndefined();
  });
});

describe('getSaatWaterService', () => {
  it('finds service by code', () => {
    const location = createLocation({
      services: [
        {
          code: 'SAAT_WATER',
          name: 'Water',
          available: true,
        },
      ],
    });

    expect(getSaatWaterService(location)).toEqual({
      code: 'SAAT_WATER',
      name: 'Water',
      available: true,
    });
  });

  it('finds service by name', () => {
    const location = createLocation({
      services: [
        {
          code: 'WATER',
          name: 'SAAT Water',
          available: true,
        },
      ],
    });

    expect(getSaatWaterService(location)).toEqual({
      code: 'WATER',
      name: 'SAAT Water',
      available: true,
    });
  });

  it('handles spaces and hyphens', () => {
    const location = createLocation({
      services: [
        {
          code: 'saat-water',
          name: 'Water',
          available: true,
        },
      ],
    });

    expect(getSaatWaterService(location)).toEqual({
      code: 'saat-water',
      name: 'Water',
      available: true,
    });
  });

  it('returns undefined when service does not exist', () => {
    const location = createLocation({
      services: [
        {
          code: 'OTHER',
          name: 'Other Service',
          available: true,
        },
      ],
    });

    expect(getSaatWaterService(location)).toBeUndefined();
  });
});

describe('isWaterAvailable', () => {
  it('returns true when SAAT Water service is available', () => {
    const location = createLocation({
      services: [
        {
          code: 'SAAT_WATER',
          name: 'SAAT Water',
          available: true,
        },
      ],
    });

    expect(isWaterAvailable(location)).toBe(true);
  });

  it('returns false when SAAT Water service is unavailable', () => {
    const location = createLocation({
      services: [
        {
          code: 'SAAT_WATER',
          name: 'SAAT Water',
          available: false,
        },
      ],
    });

    expect(isWaterAvailable(location)).toBe(false);
  });

  it('returns false when service does not exist', () => {
    const location = createLocation({
      services: [],
    });

    expect(isWaterAvailable(location)).toBe(false);
  });
});

describe('getOpeningHours', () => {
  it('returns Open 24 hours when location is open 24 hours', () => {
    const location = createLocation({
      businessHours: {
        open24h: true,
        openTime: '',
        closeTime: '',
        note: '',
      },
    });

    expect(getOpeningHours(location)).toBe('Open 24 hours');
  });

  it('formats opening and closing times', () => {
    const location = createLocation({
      businessHours: {
        open24h: false,
        openTime: '08:00:00',
        closeTime: '18:00:00',
        note: '',
      },
    });

    expect(getOpeningHours(location)).toBe('08:00 - 18:00');
  });

  it('returns empty string when hours are incomplete', () => {
    const location = createLocation({
      businessHours: {
        open24h: false,
        openTime: '',
        closeTime: '',
        note: '',
      },
    });

    expect(getOpeningHours(location)).toBe('');
  });
});

describe('isMachineOperational', () => {
  it('returns true for status code 1', () => {
    const vending = {
      type: 'SAAT Water',
      id: 1,
      code: 'SW001',
      boardId: 'BOARD001',
      status: {
        code: '1',
        label: 'Online',
      },
      online: {
        code: '1',
        label: 'Online',
      },
    };

    expect(isMachineOperational(vending)).toBe(true);
  });

  it.each(['online', 'active', 'operational', 'available'])(
    'returns true for %s status',
    (statusCode) => {
      const vending = {
        type: 'SAAT Water',
        id: 1,
        code: 'SW001',
        boardId: 'BOARD001',
        status: {
          code: statusCode,
          label: statusCode,
        },
        online: {
          code: '1',
          label: 'Online',
        },
      };

      expect(isMachineOperational(vending)).toBe(true);
    }
  );

  it('handles uppercase status codes', () => {
    const vending = {
      type: 'SAAT Water',
      id: 1,
      code: 'SW001',
      boardId: 'BOARD001',
      status: {
        code: 'ONLINE',
        label: 'Online',
      },
      online: {
        code: '1',
        label: 'Online',
      },
    };

    expect(isMachineOperational(vending)).toBe(true);
  });

  it('returns false for offline status', () => {
    const vending = {
      type: 'SAAT Water',
      id: 1,
      code: 'SW001',
      boardId: 'BOARD001',
      status: {
        code: 'offline',
        label: 'Offline',
      },
      online: {
        code: '0',
        label: 'Offline',
      },
    };

    expect(isMachineOperational(vending)).toBe(false);
  });

  it('returns false when vending is undefined', () => {
    expect(isMachineOperational(undefined)).toBe(false);
  });
});

describe('getVisiblePaymentMethods', () => {
  it('returns enabled KHQR payment method', () => {
    const khqr = {
      code: 'KHQR',
      name: 'KHQR',
      enabled: true,
    };

    const location = createLocation({
      paymentMethods: [khqr],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([khqr]);
  });

  it('returns enabled cash payment method', () => {
    const cash = {
      code: 'CASH',
      name: 'Cash',
      enabled: true,
    };

    const location = createLocation({
      paymentMethods: [cash],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([cash]);
  });

  it('finds payment method by code', () => {
    const payment = {
      code: 'khqr',
      name: 'QR Payment',
      enabled: true,
    };

    const location = createLocation({
      paymentMethods: [payment],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([payment]);
  });

  it('handles uppercase and spaces', () => {
    const payment = {
      code: 'CASH',
      name: ' Cash ',
      enabled: true,
    };

    const location = createLocation({
      paymentMethods: [payment],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([payment]);
  });

  it('does not return disabled payment methods', () => {
    const payment = {
      code: 'KHQR',
      name: 'KHQR',
      enabled: false,
    };

    const location = createLocation({
      paymentMethods: [payment],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([]);
  });

  it('does not return unsupported payment methods', () => {
    const payment = {
      code: 'CARD',
      name: 'Card',
      enabled: true,
    };

    const location = createLocation({
      paymentMethods: [payment],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([]);
  });

  it('returns empty array when there are no payment methods', () => {
    const location = createLocation({
      paymentMethods: [],
    });

    expect(getVisiblePaymentMethods(location)).toEqual([]);
  });
});
