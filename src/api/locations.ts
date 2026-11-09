import axios from 'axios';
import type { Location } from '../types/location';
import { mockLocations } from '../data/mockLocations';

const API_URL = import.meta.env.VITE_LOCATIONS_API_URL;

// "true" shows src/data/mockLocations.ts instead of the SAAT locations API.
const USE_MOCK_LOCATIONS = import.meta.env.VITE_USE_MOCK_LOCATIONS === 'true';

interface LocationsResponse {
  success: boolean;
  statusCode: number;
  message: string;

  data: {
    filters: unknown;
    locations: Location[];
  };

  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

export const getSaatWaterLocations = async (): Promise<Location[]> => {
  if (USE_MOCK_LOCATIONS) {
    return mockLocations;
  }

  if (!API_URL) {
    throw new Error('VITE_LOCATIONS_API_URL is not configured.');
  }

  const requestedLimit = 100;
  let page = 1;
  const allLocations: Location[] = [];
  let previousPageSignature = '';

  while (true) {
    const response = await axios.get<LocationsResponse>(
      `${API_URL}/user/locations`,
      {
        params: {
          service_type: 'SAATWATER',
          page,
          limit: requestedLimit,
        },
      }
    );

    const locations = response.data.data?.locations ?? [];
    const meta = response.data.meta;

    if (locations.length === 0) {
      break;
    }

    const pageSignature = locations.map((location) => location.id).join(',');

    if (pageSignature === previousPageSignature) {
      break;
    }

    previousPageSignature = pageSignature;
    allLocations.push(...locations);

    if (typeof meta?.total === 'number' && allLocations.length >= meta.total) {
      break;
    }
    page += 1;
  }

  return allLocations;
};
