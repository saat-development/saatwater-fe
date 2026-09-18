import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import type { Location } from '../../../types/location';
import waterVendingMachine from '../../../assets/images/saatwater.png';

import {
  getOpeningHours,
  getSaatWaterVending,
  getVisiblePaymentMethods,
  isMachineOperational,
  isWaterAvailable,
} from '../../../utils/location';

import { useLanguage } from '../../../contexts/LanguageContext';

import LocationDetail, {
  ArrowIcon,
  ClockIcon,
  LocationIcon,
} from './LocationDetail';

interface LocationCardProps {
  location: Location;
}

const LocationCard = ({ location }: LocationCardProps) => {
  const { t } = useLanguage();

  const [showDetails, setShowDetails] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const detailsButtonRef = useRef<HTMLButtonElement>(null);

  const vending = getSaatWaterVending(location);

  const locationName =
    location.titles?.en || location.titles?.kh || 'SAAT Water';

  const machineCode = vending?.code || '';
  const machineImage = location.imageUrl || waterVendingMachine;

  const isAvailable = isWaterAvailable(location);

  const statusLabel = isAvailable
    ? t.locationCard.available
    : t.locationCard.unavailable;

  const isMachineOnline = isMachineOperational(vending);

  const machineStatusLabel =
    vending?.online?.label ||
    (isMachineOnline ? t.locationCard.online : t.locationCard.offline);

  const openingHours = getOpeningHours(location);

  const visiblePaymentMethods = getVisiblePaymentMethods(location);

  const handleOpenGoogleMaps = () => {
    const latitude = Number(location.coordinates?.latitude);
    const longitude = Number(location.coordinates?.longitude);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return;
    }

    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

    window.open(googleMapsUrl, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    if (!showDetails) {
      detailsButtonRef.current?.focus();
      return;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const focusableElements = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstFocusableElement = focusableElements[0];

    firstFocusableElement?.focus();
  }, [showDetails]);

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setShowDetails(false);
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <>
      <div
        className="
          absolute
          bottom-3
          left-3
          right-3
          z-30
          md:bottom-4
          md:left-4
          md:right-auto
          md:w-[390px]
          lg:w-[410px]
        "
      >
        <div
          className="
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-2xl
            ring-1
            ring-[#D9E8E5]
          "
        >
          <div className="p-3.5 md:p-4">
            <div className="flex gap-3 md:gap-4">
              <div
                className="
                  h-[112px]
                  w-[88px]
                  shrink-0
                  overflow-hidden
                  rounded-xl
                  bg-[#F4FBF9]
                  md:h-[125px]
                  md:w-[100px]
                "
              >
                <img
                  src={machineImage}
                  alt={`${locationName} ${t.locationCard.waterVendingMachine}`}
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.src = waterVendingMachine;
                  }}
                />
              </div>

              <div
                className="
                  relative
                  min-w-0
                  flex-1
                  pr-7
                "
              >
                <button
                  ref={detailsButtonRef}
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="
                    absolute
                    right-0
                    top-0
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    text-[#247D72]
                    transition-all
                    duration-200
                    hover:translate-x-0.5
                    hover:bg-[#DDF3EF]
                    hover:text-[#33A897]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#33A897]/30
                    active:scale-95
                  "
                  aria-label={t.locationCard.viewDetails}
                  title={t.locationCard.viewDetails}
                >
                  <ArrowIcon />
                </button>

                <h3
                  className="
                    truncate
                    text-sm
                    font-bold
                    leading-5
                    text-[#183331]
                    md:text-base
                    md:leading-6
                  "
                >
                  {locationName}
                </h3>

                {machineCode && (
                  <p
                    className="
                      mt-0.5
                      truncate
                      text-[11px]
                      font-medium
                      text-[#247D72]
                      md:text-xs
                    "
                  >
                    {t.locationCard.machine}: {machineCode}
                  </p>
                )}

                {location.address && (
                  <div
                    className="
                      mt-3
                      flex
                      items-start
                      gap-2
                      text-xs
                      text-[#607572]
                      md:text-sm
                    "
                  >
                    <LocationIcon
                      className="
                        h-4
                        w-4
                        shrink-0
                        text-[#33A897]
                        md:h-[18px]
                        md:w-[18px]
                      "
                    />

                    <span className="line-clamp-2">{location.address}</span>
                  </div>
                )}

                {openingHours && (
                  <div
                    className="
                      mt-2
                      flex
                      items-center
                      gap-2
                      text-xs
                      md:text-sm
                    "
                  >
                    <ClockIcon className="h-4 w-4 shrink-0 text-[#33A897]" />

                    <span
                      className="
                        truncate
                        font-medium
                        text-[#607572]
                      "
                    >
                      {openingHours.toLowerCase().includes('24')
                        ? t.locationDetail.open24Hours
                        : openingHours}
                    </span>
                  </div>
                )}

                <div className="mt-2 flex items-center gap-2">
                  <span
                    className={`
                      h-2
                      w-2
                      shrink-0
                      rounded-full
                      ${isAvailable ? 'bg-green-500' : 'bg-red-500'}
                    `}
                  />

                  <span
                    className={`
                      text-xs
                      font-medium
                      md:text-sm
                      ${isAvailable ? 'text-green-600' : 'text-red-600'}
                    `}
                  >
                    {statusLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LocationDetail
        showDetails={showDetails}
        setShowDetails={setShowDetails}
        dialogRef={dialogRef}
        handleDialogKeyDown={handleDialogKeyDown}
        location={location}
        locationName={locationName}
        machineCode={machineCode}
        machineImage={machineImage}
        isAvailable={isAvailable}
        statusLabel={statusLabel}
        vending={vending}
        isMachineOnline={isMachineOnline}
        machineStatusLabel={machineStatusLabel}
        openingHours={openingHours}
        visiblePaymentMethods={visiblePaymentMethods}
        handleOpenGoogleMaps={handleOpenGoogleMaps}
      />
    </>
  );
};

export default LocationCard;
