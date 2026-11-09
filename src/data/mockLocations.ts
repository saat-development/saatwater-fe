import type { Location } from '../types/location';

/**
 * Mock SAAT Water vending machines for the homepage map, used instead of the
 * SAAT locations API when VITE_USE_MOCK_LOCATIONS=true.
 *
 * To get coordinates: open Google Maps, right-click the place, and click
 * the "11.55, 104.92" numbers at the top of the menu to copy them.
 */
interface MockLocationInput {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  address: string;
  province: string;
  machineCode: string;
  open24h?: boolean;
  openTime?: string; // "07:00"
  closeTime?: string; // "21:00"
  available?: boolean;
  online?: boolean;
  imageUrl?: string;
}

const MOCK_LOCATIONS: MockLocationInput[] = [
  {
    id: 1,
    name: 'សាត វ៉ទ័រ - វត្តភ្នំ',
    latitude: 11.5763,
    longitude: 104.9232,
    address: 'ផ្លូវលេខ ៩៦ ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ',
    province: 'Phnom Penh',
    machineCode: 'SW-001',
    open24h: true,
  },
  {
    id: 2,
    name: 'សាត វ៉ទ័រ - ផ្សារធំថ្មី',
    latitude: 11.5696,
    longitude: 104.9213,
    address: 'ផ្លូវកាល់ម៉ែត (លេខ ៥៣) រាជធានីភ្នំពេញ',
    province: 'Phnom Penh',
    machineCode: 'SW-002',
    open24h: true,
  },
  {
    id: 3,
    name: 'សាត វ៉ទ័រ - ផ្សារទួលទំពូង',
    latitude: 11.5413,
    longitude: 104.9183,
    address: 'ផ្លូវលេខ ១៥៥ ខណ្ឌចំការមន រាជធានីភ្នំពេញ',
    province: 'Phnom Penh',
    machineCode: 'SW-003',
    open24h: true,
  },
  {
    id: 4,
    name: 'សាត វ៉ទ័រ - វិមានឯករាជ្យ',
    latitude: 11.5564,
    longitude: 104.9282,
    address: 'មហាវិថីព្រះនរោត្តម ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ',
    province: 'Phnom Penh',
    machineCode: 'SW-004',
    open24h: true,
  },
  {
    id: 5,
    name: 'សាត វ៉ទ័រ - ពហុកីឡដ្ឋានអូឡាំពិក',
    latitude: 11.5584,
    longitude: 104.9113,
    address: 'ខណ្ឌ៧មករា រាជធានីភ្នំពេញ',
    province: 'Phnom Penh',
    machineCode: 'SW-005',
    open24h: true,
    online: false,
    available: false,
  },
  {
    id: 6,
    name: 'សាត វ៉ទ័រ - សៀមរាប',
    latitude: 13.3633,
    longitude: 103.8564,
    address: 'ផ្លូវផាប់ ខេត្តសៀមរាប',
    province: 'Siem Reap',
    machineCode: 'SW-006',
    open24h: true,
  },
  {
    id: 7,
    name: 'សាត វ៉ទ័រ - បាត់ដំបង',
    latitude: 13.1027,
    longitude: 103.1982,
    address: 'ក្រុងបាត់ដំបង ខេត្តបាត់ដំបង',
    province: 'Battambang',
    machineCode: 'SW-007',
    open24h: true,
  },
  {
    id: 8,
    name: 'សាត វ៉ទ័រ - កំពត',
    latitude: 10.6104,
    longitude: 104.1815,
    address: 'ក្រុងកំពត ខេត្តកំពត',
    province: 'Kampot',
    machineCode: 'SW-008',
    open24h: true,
  },
  {
    id: 9,
    name: 'សាត វ៉ទ័រ - ព្រះសីហនុ',
    latitude: 10.6253,
    longitude: 103.5234,
    address: 'ក្រុងព្រះសីហនុ ខេត្តព្រះសីហនុ',
    province: 'Preah Sihanouk',
    machineCode: 'SW-009',
    open24h: true,
  },
  {
    id: 10,
    name: 'សាត វ៉ទ័រ - កំពង់ចាម',
    latitude: 11.9934,
    longitude: 105.4635,
    address: 'ក្រុងកំពង់ចាម ខេត្តកំពង់ចាម',
    province: 'Kampong Cham',
    machineCode: 'SW-010',
    open24h: true,
  },
];

function toLocation(input: MockLocationInput): Location {
  const available = input.available ?? true;
  const online = input.online ?? true;
  const status = online
    ? { code: 'online', label: 'Online' }
    : { code: 'offline', label: 'Offline' };

  return {
    id: input.id,
    regionId: 0,
    province: {
      id: 0,
      name: input.province,
      code: '',
      localName: input.province,
    },
    coordinates: {
      latitude: input.latitude,
      longitude: input.longitude,
    },
    address: input.address,
    statuses: { store: 'active', owner: 'active' },
    storeDetail: '',
    titles: {
      en: input.name,
      kh: input.name,
    },
    services: [{ code: 'SAATWATER', name: 'SAAT Water', available }],
    businessHours: {
      open24h: input.open24h ?? false,
      openTime: input.openTime ?? '',
      closeTime: input.closeTime ?? '',
      note: '',
    },
    paymentMethods: [
      { code: 'KHQR', name: 'KHQR', enabled: true },
      { code: 'CASH', name: 'Cash', enabled: true },
    ],
    vendings: [
      {
        type: 'SAATWATER',
        id: input.id,
        code: input.machineCode,
        boardId: '',
        status,
        online: status,
      },
    ],
    serviceAvailable: available,
    qualityWaterCheck: true,
    imageUrl: input.imageUrl ?? '',
  };
}

export const mockLocations: Location[] = MOCK_LOCATIONS.map(toLocation);
