import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import {
  Map as GoogleMap,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';

import {
  MarkerClusterer,
  SuperClusterAlgorithm,
} from '@googlemaps/markerclusterer';

import { useLanguage } from '../../../contexts/LanguageContext';

import type { Location } from '../../../types/location';
import { getSaatWaterLocations } from '../../../api/locations';

import { isSaatWaterVending, normalizeText } from '../../../utils/location';

import LocationCard from './LocationCard';

const DEFAULT_CENTER = {
  lat: 11.5564,
  lng: 104.9282,
};

const DEFAULT_ZOOM = 9;
const MIN_ZOOM = 2;
const MAX_ZOOM = 15;
const CLUSTER_MAX_ZOOM = MAX_ZOOM - 1;

function getClusterRadius(zoom: number): number {
  if (zoom <= 9) {
    return 180;
  }

  if (zoom <= 11) {
    return 150;
  }

  if (zoom <= 13) {
    return 110;
  }

  return 80;
}

function getZoomBasedSize(
  zoom: number,
  minSize: number,
  maxSize: number
): number {
  const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));

  const progress = (clampedZoom - MIN_ZOOM) / (MAX_ZOOM - MIN_ZOOM);

  return Math.round(minSize + progress * (maxSize - minSize));
}

function createVendingMachineMarkerIcon(selected: boolean, zoom: number) {
  const baseWidth = getZoomBasedSize(zoom, 42, 60);

  const baseHeight = Math.round(baseWidth * (70 / 56));

  const size = selected ? Math.round(baseWidth * 1.12) : baseWidth;

  const height = selected ? Math.round(baseHeight * 1.12) : baseHeight;

  const svg = `
    <svg
      width="${size}"
      height="${height}"
      viewBox="0 0 56 70"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="
          M28 68
          C28 68 5 43 5 27
          C5 12 15.3 2 28 2
          C40.7 2 51 12 51 27
          C51 43 28 68 28 68Z
        "
        fill="#ffffff"
        stroke="#0F2F6D"
        stroke-width="3"
      />

      <circle
        cx="28"
        cy="27"
        r="19"
        fill="#0F2F6D"
      />

      <rect
        x="20"
        y="16"
        width="16"
        height="23"
        rx="2"
        fill="none"
        stroke="#ffffff"
        stroke-width="2.2"
      />

      <path
        d="M22 20h12"
        stroke="#ffffff"
        stroke-width="2.2"
        stroke-linecap="round"
      />

      <rect
        x="23"
        y="22"
        width="10"
        height="6"
        rx="1"
        fill="#ffffff"
      />

      <circle
        cx="24.5"
        cy="32"
        r="1"
        fill="#ffffff"
      />

      <circle
        cx="28"
        cy="32"
        r="1"
        fill="#ffffff"
      />

      <circle
        cx="31.5"
        cy="32"
        r="1"
        fill="#ffffff"
      />

      <path
        d="M23 36h10"
        stroke="#ffffff"
        stroke-width="2.2"
        stroke-linecap="round"
      />
    </svg>
  `;

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new google.maps.Size(size, height),
    anchor: new google.maps.Point(size / 2, height),
  };
}

function getClusterSize(zoom: number): number {
  return getZoomBasedSize(zoom, 40, 64);
}

function createClusterIcon(count: number, zoom: number) {
  const size = getClusterSize(zoom);

  let fontSize = 20;

  if (count >= 1000) {
    fontSize = 14;
  } else if (count >= 100) {
    fontSize = 16;
  } else if (count >= 10) {
    fontSize = 19;
  }

  const svg = `
    <svg
      width="${size}"
      height="${size}"
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="24"
        cy="24"
        r="22"
        fill="#ffffff"
      />

      <circle
        cx="24"
        cy="24"
        r="18"
        fill="#0F2F6D"
      />

      <text
        x="24"
        y="24"
        text-anchor="middle"
        dominant-baseline="central"
        font-family="Arial, Helvetica, sans-serif"
        font-size="${fontSize}"
        font-weight="700"
        fill="#ffffff"
      >
        ${count}
      </text>
    </svg>
  `;

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new google.maps.Size(size, size),
    anchor: new google.maps.Point(size / 2, size / 2),
  };
}

interface ClusteredMarkersProps {
  locations: Location[];
  selectedLocation: Location | null;
  onSelectLocation: (location: Location) => void;
}

function ClusteredMarkers({
  locations,
  selectedLocation,
  onSelectLocation,
}: ClusteredMarkersProps) {
  const map = useMap();

  const clustererRef = useRef<MarkerClusterer | null>(null);

  const markersRef = useRef<google.maps.Marker[]>([]);

  const zoomRef = useRef<number>(DEFAULT_ZOOM);

  const createClusterer = useCallback(
    (currentMap: google.maps.Map, currentZoom: number) => {
      if (clustererRef.current) {
        clustererRef.current.clearMarkers();
        clustererRef.current.setMap(null);
        clustererRef.current = null;
      }

      const radius = getClusterRadius(currentZoom);

      const clusterer = new MarkerClusterer({
        map: currentMap,

        algorithm: new SuperClusterAlgorithm({
          radius,
          maxZoom: CLUSTER_MAX_ZOOM,
        }),

        renderer: {
          render: ({ count, position }) => {
            const rendererZoom = zoomRef.current;

            return new google.maps.Marker({
              position,
              icon: createClusterIcon(count, rendererZoom),
              zIndex: google.maps.Marker.MAX_ZINDEX + count,
              title: `${count} vending machines`,
              optimized: true,
            });
          },
        },
      });

      clustererRef.current = clusterer;

      if (markersRef.current.length > 0) {
        clusterer.addMarkers(markersRef.current);
        clusterer.render();
      }

      return clusterer;
    },
    []
  );

  useEffect(() => {
    if (!map) {
      return;
    }

    const initialZoom = map.getZoom() ?? DEFAULT_ZOOM;

    zoomRef.current = initialZoom;

    createClusterer(map, initialZoom);

    const zoomListener = map.addListener('zoom_changed', () => {
      const newZoom = map.getZoom() ?? DEFAULT_ZOOM;

      zoomRef.current = newZoom;

      markersRef.current.forEach((marker) => {
        const locationId = marker.get('locationId');

        const isSelected = locationId === selectedLocation?.id;

        marker.setIcon(createVendingMachineMarkerIcon(isSelected, newZoom));
      });

      createClusterer(map, newZoom);
    });

    return () => {
      google.maps.event.removeListener(zoomListener);

      if (clustererRef.current) {
        clustererRef.current.clearMarkers();
        clustererRef.current.setMap(null);
        clustererRef.current = null;
      }
    };
  }, [map, createClusterer, selectedLocation?.id]);

  useEffect(() => {
    if (!map) {
      return;
    }

    if (clustererRef.current) {
      clustererRef.current.clearMarkers();
    }

    markersRef.current.forEach((marker) => {
      marker.setMap(null);
    });

    markersRef.current = [];

    const validLocations = locations.filter((location) => {
      const latitude = Number(location.coordinates?.latitude);

      const longitude = Number(location.coordinates?.longitude);

      return Number.isFinite(latitude) && Number.isFinite(longitude);
    });

    const currentZoom = map.getZoom() ?? DEFAULT_ZOOM;

    zoomRef.current = currentZoom;

    const markers = validLocations.map((location) => {
      const latitude = Number(location.coordinates.latitude);

      const longitude = Number(location.coordinates.longitude);

      const isSelected = selectedLocation?.id === location.id;

      const title = location.titles?.en || location.titles?.kh || 'SAAT Water';

      const marker = new google.maps.Marker({
        position: {
          lat: latitude,
          lng: longitude,
        },

        title,

        icon: createVendingMachineMarkerIcon(isSelected, currentZoom),

        zIndex: isSelected ? 1000 : 1,

        optimized: true,
      });

      marker.set('locationId', location.id);

      marker.addListener('click', () => {
        onSelectLocation(location);
      });

      return marker;
    });

    markersRef.current = markers;

    if (clustererRef.current) {
      clustererRef.current.addMarkers(markers);

      clustererRef.current.render();
    }

    return () => {
      if (clustererRef.current) {
        clustererRef.current.clearMarkers();
      }

      markers.forEach((marker) => {
        marker.setMap(null);
      });
    };
  }, [map, locations, selectedLocation?.id, onSelectLocation]);

  return null;
}

interface SearchResultsProps {
  search: string;
  locations: Location[];
  onSelect: (location: Location) => void;
}

function SearchResults({ search, locations, onSelect }: SearchResultsProps) {
  const { t } = useLanguage();

  if (!search.trim()) {
    return null;
  }

  if (locations.length === 0) {
    return null;
  }

  const results = locations.slice(0, 5);

  return (
    <div
      className="
        absolute
        left-3
        right-3
        top-[62px]
        z-30
        w-auto
        overflow-hidden
        rounded-xl
        bg-white
        shadow-xl
        ring-1
        ring-slate-200
        md:left-auto
        md:right-4
        md:top-[72px]
        md:w-[360px]
        md:rounded-2xl
        lg:w-[385px]
      "
    >
      <div
        className="
          border-b
          border-slate-100
          px-3
          py-2
          md:px-4
          md:py-2.5
        "
      >
        <p
          className="
            text-[10px]
            font-semibold
            uppercase
            tracking-wider
            text-slate-400
            md:text-xs
          "
        >
          {t.waterVendingMap.matchingLocations}
        </p>
      </div>

      <div
        className="
          max-h-[240px]
          overflow-y-auto
          md:max-h-[280px]
        "
      >
        {results.map((location) => {
          const name =
            location.titles?.en || location.titles?.kh || 'SAAT Water';

          const machineCodes = location.vendings
            ?.filter(isSaatWaterVending)
            .map((vending) => vending.code)
            .filter(Boolean)
            .join(', ');

          return (
            <button
              key={location.id}
              type="button"
              onClick={() => onSelect(location)}
              className="
                flex
                w-full
                items-start
                gap-2.5
                border-b
                border-slate-100
                px-3
                py-2.5
                text-left
                transition
                last:border-b-0
                hover:bg-slate-50
                md:gap-3
                md:px-4
                md:py-3
              "
            >
              <div
                className="
                  mt-0.5
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-[#0F2F6D]/10
                  md:h-9
                  md:w-9
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="
                    h-3.5
                    w-3.5
                    text-[#0F2F6D]
                    md:h-4
                    md:w-4
                  "
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />

                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="
                    truncate
                    text-xs
                    font-semibold
                    text-slate-800
                    md:text-sm
                  "
                >
                  {name}
                </p>

                {location.address && (
                  <p
                    className="
                      mt-0.5
                      truncate
                      text-[10px]
                      text-slate-500
                      md:text-xs
                    "
                  >
                    {location.address}
                  </p>
                )}

                {machineCodes && (
                  <p
                    className="
                      mt-1
                      text-[10px]
                      font-medium
                      text-[#0F2F6D]
                      md:text-xs
                    "
                  >
                    {machineCodes}
                  </p>
                )}
              </div>

              <svg
                viewBox="0 0 20 20"
                className="
                  mt-1
                  h-3.5
                  w-3.5
                  shrink-0
                  text-slate-400
                  md:mt-2
                  md:h-4
                  md:w-4
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  d="M7 4l5 6-5 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          );
        })}
      </div>

      {locations.length > 5 && (
        <div
          className="
            border-t
            border-slate-100
            px-3
            py-2
            md:px-4
            md:py-2.5
          "
        >
          <p
            className="
              text-[10px]
              text-slate-400
              md:text-xs
            "
          >
            {t.waterVendingMap.showingFiveOf.replace(
              '{count}',
              String(locations.length)
            )}
          </p>
        </div>
      )}
    </div>
  );
}

interface MapReadyProps {
  onReady: (map: google.maps.Map) => void;
}

function MapReady({ onReady }: MapReadyProps) {
  const map = useMap();

  useEffect(() => {
    if (map) {
      onReady(map);
    }
  }, [map, onReady]);

  return null;
}

export default function WaterVendingMapContent() {
  const { t } = useLanguage();

  const [locations, setLocations] = useState<Location[]>([]);

  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null
  );

  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const mapsLoadingStatus = useApiLoadingStatus();

  const mapRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadLocations = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getSaatWaterLocations();

        if (!isMounted) {
          return;
        }

        console.log('SAAT Water locations:', data);

        setLocations(data);
      } catch (err) {
        console.error('Failed to load SAAT Water locations:', err);

        if (!isMounted) {
          return;
        }

        setError('loadError');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadLocations();

    return () => {
      isMounted = false;
    };
  }, []);

  const isMapsLoading =
    mapsLoadingStatus === 'LOADING' || mapsLoadingStatus === 'NOT_LOADED';

  const isMapsFailed = mapsLoadingStatus === 'FAILED';

  const isMapsLoaded = mapsLoadingStatus === 'LOADED';

  const filteredLocations = useMemo(() => {
    const keyword = normalizeText(search);

    if (!keyword) {
      return locations;
    }

    return locations.filter((location) => {
      const englishName = normalizeText(location.titles?.en);

      const khmerName = normalizeText(location.titles?.kh);

      const address = normalizeText(location.address);

      const province = normalizeText(location.province?.name);

      const hasMatchingMachineCode =
        location.vendings?.some((vending) => {
          const vendingCode = normalizeText(vending.code);

          return isSaatWaterVending(vending) && vendingCode.includes(keyword);
        }) ?? false;

      return (
        englishName.includes(keyword) ||
        khmerName.includes(keyword) ||
        address.includes(keyword) ||
        province.includes(keyword) ||
        hasMatchingMachineCode
      );
    });
  }, [locations, search]);

  const handleSelectLocation = useCallback((location: Location) => {
    setSelectedLocation(location);

    setSearch('');

    if (!mapRef.current) {
      return;
    }

    const latitude = Number(location.coordinates?.latitude);

    const longitude = Number(location.coordinates?.longitude);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      console.error('Invalid location coordinates:', location);

      return;
    }

    mapRef.current.panTo({
      lat: latitude,
      lng: longitude,
    });

    mapRef.current.setZoom(MAX_ZOOM);
  }, []);

  const handleMapClick = useCallback(() => {
    setSelectedLocation(null);
  }, []);

  const handleSearchKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' && filteredLocations.length === 1) {
        handleSelectLocation(filteredLocations[0]);
      }

      if (event.key === 'Escape') {
        setSearch('');
      }
    },
    [filteredLocations, handleSelectLocation]
  );

  const handleRetryMap = useCallback(() => {
    window.location.reload();
  }, []);

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-xl
        border
        border-slate-200
        bg-white
        shadow-sm
        md:rounded-2xl
        lg:rounded-3xl
      "
    >
      <div
        className="
          relative
          h-[420px]
          w-full
          md:h-[520px]
          lg:h-[600px]
        "
      >
        <div
          className="
            absolute
            left-3
            right-3
            top-3
            z-20
            md:left-4
            md:right-auto
            md:top-4
          "
        >
          <div
            className="
              w-full
              md:w-[360px]
              lg:w-[385px]
            "
          >
            <div
              className="
                flex
                items-center
                gap-2.5
                rounded-xl
                bg-white/95
                px-3
                py-2.5
                shadow-xl
                ring-1
                ring-slate-200/80
                backdrop-blur-sm
                md:gap-3
                md:rounded-2xl
                md:px-4
                md:py-3
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="
                  h-4
                  w-4
                  shrink-0
                  text-[#0F2F6D]
                  md:h-5
                  md:w-5
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />

                <path d="m20 20-4-4" />
              </svg>

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder={t.waterVendingMap.searchPlaceholder}
                className="
                  min-w-0
                  w-full
                  bg-transparent
                  text-xs
                  text-slate-800
                  outline-none
                  placeholder:text-slate-500
                  md:text-sm
                "
                aria-label={t.waterVendingMap.searchAriaLabel}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="
                    flex
                    h-6
                    w-6
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    text-lg
                    text-slate-400
                    transition
                    hover:bg-slate-100
                    hover:text-slate-700
                  "
                  aria-label={t.waterVendingMap.clearSearch}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>

        <SearchResults
          search={search}
          locations={filteredLocations}
          onSelect={handleSelectLocation}
        />

        {!loading && !error && isMapsLoaded && locations.length > 0 && (
          <div
            className="
                absolute
                left-3
                top-[66px]
                z-20
                rounded-full
                bg-white/95
                px-2.5
                py-1
                text-[10px]
                font-medium
                text-slate-600
                shadow-md
                ring-1
                ring-slate-200/80
                backdrop-blur-sm
                md:left-4
                md:top-[76px]
                md:px-3
                md:py-1.5
                md:text-xs
              "
          >
            {filteredLocations.length}{' '}
            {filteredLocations.length === 1
              ? t.waterVendingMap.location
              : t.waterVendingMap.locations}{' '}
            {t.waterVendingMap.found}
          </div>
        )}

        {!isMapsFailed && (
          <GoogleMap
            defaultCenter={DEFAULT_CENTER}
            defaultZoom={DEFAULT_ZOOM}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            gestureHandling="greedy"
            disableDefaultUI={false}
            streetViewControl={false}
            mapTypeControl={false}
            fullscreenControl={false}
            clickableIcons={false}
            onClick={handleMapClick}
            className="h-full w-full"
          >
            <MapReady
              onReady={(map) => {
                mapRef.current = map;
              }}
            />

            <ClusteredMarkers
              locations={filteredLocations}
              selectedLocation={selectedLocation}
              onSelectLocation={handleSelectLocation}
            />
          </GoogleMap>
        )}

        {selectedLocation && <LocationCard location={selectedLocation} />}

        {loading && (
          <div
            className="
              absolute
              inset-0
              z-40
              flex
              items-center
              justify-center
              bg-white/60
              p-4
              backdrop-blur-sm
            "
          >
            <div
              className="
                flex
                items-center
                gap-3
                rounded-xl
                bg-white
                px-4
                py-2.5
                text-xs
                font-medium
                text-slate-700
                shadow-lg
                md:px-5
                md:py-3
                md:text-sm
              "
            >
              <span
                className="
                  h-4
                  w-4
                  animate-spin
                  rounded-full
                  border-2
                  border-slate-200
                  border-t-[#0F2F6D]
                "
              />

              {t.waterVendingMap.loadingLocations}
            </div>
          </div>
        )}

        {!loading && !error && isMapsLoading && (
          <div
            className="
                absolute
                inset-0
                z-40
                flex
                items-center
                justify-center
                bg-white/60
                p-4
                backdrop-blur-sm
              "
          >
            <div
              className="
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  bg-white
                  px-4
                  py-2.5
                  text-xs
                  font-medium
                  text-slate-700
                  shadow-lg
                  md:px-5
                  md:py-3
                  md:text-sm
                "
            >
              <span
                className="
                    h-4
                    w-4
                    animate-spin
                    rounded-full
                    border-2
                    border-slate-200
                    border-t-[#0F2F6D]
                  "
              />

              {t.waterVendingMap.loadingMap}
            </div>
          </div>
        )}

        {!loading && error && (
          <div
            className="
              absolute
              left-3
              right-3
              top-1/2
              z-50
              mx-auto
              max-w-md
              -translate-y-1/2
              rounded-2xl
              bg-white
              p-5
              text-center
              shadow-xl
              ring-1
              ring-red-100
              md:p-6
            "
          >
            <div
              className="
                mx-auto
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                bg-red-50
                text-red-500
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />

                <path d="M12 8v4" strokeLinecap="round" />

                <circle
                  cx="12"
                  cy="16"
                  r="0.8"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </div>

            <h3
              className="
                mt-3
                text-sm
                font-semibold
                text-slate-800
                md:text-base
              "
            >
              {t.waterVendingMap.unableToLoad}
            </h3>

            <p
              className="
                mt-1.5
                text-xs
                leading-5
                text-slate-500
                md:text-sm
              "
            >
              {error === 'loadError' ? t.waterVendingMap.loadError : error}
            </p>
          </div>
        )}

        {!loading && !error && isMapsFailed && (
          <div
            className="
                absolute
                left-3
                right-3
                top-1/2
                z-50
                mx-auto
                max-w-md
                -translate-y-1/2
                rounded-2xl
                bg-white
                p-5
                text-center
                shadow-xl
                ring-1
                ring-red-100
                md:left-4
                md:right-auto
                md:top-auto
                md:bottom-4
                md:translate-y-0
                md:w-[360px]
                md:p-6
                lg:w-[385px]
              "
          >
            <div
              className="
                  mx-auto
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-red-50
                  text-red-600
                "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />

                <path d="M12 8v4" strokeLinecap="round" />

                <circle
                  cx="12"
                  cy="16"
                  r="0.8"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </div>

            <h3
              className="
                  mt-3
                  text-sm
                  font-semibold
                  text-slate-900
                  md:text-base
                "
            >
              {t.waterVendingMap.mapUnavailable}
            </h3>

            <p
              className="
                  mt-1.5
                  text-xs
                  leading-5
                  text-slate-500
                  md:text-sm
                "
            >
              {t.waterVendingMap.mapUnavailableDescription}
            </p>

            <button
              type="button"
              onClick={handleRetryMap}
              className="
                  mt-4
                  inline-flex
                  min-h-10
                  items-center
                  justify-center
                  rounded-full
                  bg-[#0F2F6D]
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#0f4fcf]
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#0F2F6D]/30
                  focus:ring-offset-2
                  active:scale-[0.98]
                "
            >
              {t.waterVendingMap.tryAgain}
            </button>
          </div>
        )}

        {!loading && !error && isMapsFailed && locations.length > 0 && (
          <div
            className="
                absolute
                bottom-3
                left-3
                right-3
                z-40
                max-h-[220px]
                overflow-y-auto
                rounded-2xl
                bg-white
                p-3
                shadow-xl
                ring-1
                ring-slate-200
                md:bottom-4
                md:left-4
                md:right-auto
                md:w-[360px]
                md:max-h-[280px]
                lg:w-[385px]
              "
          >
            <div className="mb-2 px-1">
              <p
                className="
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-wider
                    text-slate-400
                    md:text-xs
                  "
              >
                {t.waterVendingMap.availableLocations}
              </p>
            </div>

            <div className="space-y-1">
              {locations.slice(0, 10).map((location) => {
                const name =
                  location.titles?.en || location.titles?.kh || 'SAAT Water';

                return (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(location);
                      setSearch('');
                    }}
                    className="
                        flex
                        w-full
                        items-start
                        gap-3
                        rounded-xl
                        p-2.5
                        text-left
                        transition
                        hover:bg-slate-50
                        focus:outline-none
                        focus:ring-2
                        focus:ring-[#0F2F6D]/20
                      "
                  >
                    <div
                      className="
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-[#0F2F6D]/10
                        "
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="
                            h-4
                            w-4
                            text-[#0F2F6D]
                          "
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />

                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="
                            truncate
                            text-xs
                            font-semibold
                            text-slate-800
                            md:text-sm
                          "
                      >
                        {name}
                      </p>

                      {location.address && (
                        <p
                          className="
                              mt-0.5
                              truncate
                              text-[10px]
                              text-slate-500
                              md:text-xs
                            "
                        >
                          {location.address}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {locations.length > 10 && (
              <p
                className="
                    mt-2
                    px-1
                    text-[10px]
                    text-slate-400
                    md:text-xs
                  "
              >
                {t.waterVendingMap.showingTenOf.replace(
                  '{count}',
                  String(locations.length)
                )}
              </p>
            )}
          </div>
        )}

        {!loading && !error && isMapsLoaded && locations.length === 0 && (
          <div
            className="
                pointer-events-none
                absolute
                bottom-4
                left-1/2
                z-20
                -translate-x-1/2
              "
          >
            <div
              className="
                  whitespace-nowrap
                  rounded-full
                  bg-white/95
                  px-4
                  py-2
                  text-xs
                  font-medium
                  text-slate-600
                  shadow-lg
                  ring-1
                  ring-slate-200
                  backdrop-blur-sm
                  md:px-5
                  md:py-2.5
                  md:text-sm
                "
            >
              {t.waterVendingMap.noLocationsAvailable}
            </div>
          </div>
        )}

        {!loading &&
          !error &&
          isMapsLoaded &&
          search.trim() &&
          filteredLocations.length === 0 &&
          locations.length > 0 && (
            <div
              className="
                absolute
                left-3
                right-3
                top-[108px]
                z-30
                rounded-xl
                bg-white
                px-3
                py-3
                shadow-xl
                ring-1
                ring-slate-200
                md:left-4
                md:right-auto
                md:top-[120px]
                md:w-[360px]
                md:rounded-2xl
                md:px-4
                md:py-4
                lg:w-[385px]
              "
            >
              <div
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  bg-slate-100
                  md:h-10
                  md:w-10
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="
                    h-4
                    w-4
                    text-slate-500
                    md:h-5
                    md:w-5
                  "
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />

                  <path d="m20 20-4-4" />
                </svg>
              </div>

              <p
                className="
                  mt-2
                  text-sm
                  font-semibold
                  text-slate-800
                  md:mt-3
                "
              >
                {t.waterVendingMap.noLocationsFound}
              </p>

              <p
                className="
                  mt-1
                  text-[11px]
                  leading-4
                  text-slate-500
                  md:text-xs
                  md:leading-5
                "
              >
                {t.waterVendingMap.noLocationsMatch.replace('{search}', search)}
              </p>

              <button
                type="button"
                onClick={() => setSearch('')}
                className="
                  mt-2
                  text-[11px]
                  font-semibold
                  text-[#0F2F6D]
                  transition
                  hover:underline
                  md:mt-3
                  md:text-xs
                "
              >
                {t.waterVendingMap.clearSearch}
              </button>
            </div>
          )}
      </div>
    </div>
  );
}
