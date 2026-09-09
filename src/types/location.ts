export interface LocationService {
  code: string;
  name: string;
  available: boolean;
}

export interface Location {
  id: number;
  regionId: number;

  province: {
    id: number;
    name: string;
    code: string;
    localName: string;
  };

  coordinates: {
    latitude: number;
    longitude: number;
  };

  address: string;

  statuses: {
    store: string;
    owner: string;
  };

  storeDetail: string;

  titles: {
    kh: string;
    en: string;
  };

  services: LocationService[];

  businessHours: {
    open24h: boolean;
    openTime: string;
    closeTime: string;
    note: string;
  };

  paymentMethods: {
    code: string;
    name: string;
    enabled: boolean;

    providers?: {
      code: string;
      name: string;
      enabled: boolean;
    }[];
  }[];

  vendings: {
    type: string;
    id: number;
    code: string;
    boardId: string;

    status: {
      code: string;
      label: string;
    };

    online: {
      code: string;
      label: string;
    };

    khqrProvider?: string;
  }[];

  serviceAvailable: boolean;
  qualityWaterCheck: boolean;
  imageUrl: string;
  distanceKm?: number;
}
