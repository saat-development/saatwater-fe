import type { RefObject } from 'react';
import type { KeyboardEvent } from 'react';

import type { Location } from '../../../types/location';
import waterVendingMachine from '../../../assets/images/saatwater.png';

import { useLanguage } from '../../../contexts/LanguageContext';

interface LocationDetailProps {
  showDetails: boolean;
  setShowDetails: (value: boolean) => void;
  dialogRef: RefObject<HTMLDivElement | null>;
  handleDialogKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;

  location: Location;
  locationName: string;
  machineCode: string;
  machineImage: string;

  isAvailable: boolean;
  statusLabel: string;

  vending: Location['vendings'][number] | undefined;
  isMachineOnline: boolean;
  machineStatusLabel: string;

  openingHours: string;
  visiblePaymentMethods: Location['paymentMethods'];

  handleOpenGoogleMaps: () => void;
}

interface IconProps {
  className?: string;
}

const LocationDetail = ({
  showDetails,
  setShowDetails,
  dialogRef,
  handleDialogKeyDown,
  location,
  locationName,
  machineCode,
  machineImage,
  isAvailable,
  statusLabel,
  vending,
  isMachineOnline,
  machineStatusLabel,
  openingHours,
  visiblePaymentMethods,
  handleOpenGoogleMaps,
}: LocationDetailProps) => {
  const { t } = useLanguage();

  if (!showDetails) {
    return null;
  }

  const waterAvailabilityTitle = isAvailable
    ? t.locationDetail.waterAvailable
    : t.locationDetail.currentlyUnavailable;

  const waterAvailabilityDescription = isAvailable
    ? t.locationDetail.machineReady
    : t.locationDetail.tryAnotherLocation;

  return (
    <div
      ref={dialogRef}
      className="
        absolute
        inset-0
        z-[60]
        flex
        items-center
        justify-center
        bg-slate-950/55
        p-2
        backdrop-blur-sm
        md:p-4
        lg:p-6
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-details-title"
      tabIndex={-1}
      onKeyDown={handleDialogKeyDown}
      onClick={() => setShowDetails(false)}
    >
      <div
        className="
          flex
          max-h-[calc(100%-1rem)]
          w-full
          max-w-2xl
          flex-col
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-2xl
          md:max-h-[calc(100%-2rem)]
          md:rounded-3xl
          lg:max-h-[90%]
        "
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="
            relative
            shrink-0
            border-b
            border-slate-100
            bg-white
            px-4
            py-4
            md:px-6
            md:py-5
            lg:py-6
          "
        >
          <button
            type="button"
            onClick={() => setShowDetails(false)}
            className="
              absolute
              right-3
              top-3
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-slate-100
              text-xl
              leading-none
              text-slate-500
              transition
              hover:bg-slate-200
              hover:text-slate-800
              focus:outline-none
              focus:ring-2
              focus:ring-[#0F2F6D]/30
              active:scale-95
              md:right-4
              md:top-4
            "
            aria-label={t.locationDetail.closeDetails}
          >
            ×
          </button>

          <div className="pr-12">
            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#0F2F6D]
                md:text-xs
              "
            >
              SAAT Water
            </p>

            <h2
              id="location-details-title"
              className="
                mt-1
                line-clamp-2
                text-lg
                font-bold
                leading-6
                text-slate-900
                md:text-2xl
                md:leading-8
              "
            >
              {locationName}
            </h2>

            <div className="mt-2 flex items-center gap-2">
              <span
                className={`
                  h-2.5
                  w-2.5
                  shrink-0
                  rounded-full
                  ${isAvailable ? 'bg-green-500' : 'bg-red-500'}
                `}
              />

              <span
                className={`
                  text-xs
                  font-semibold
                  md:text-sm
                  ${isAvailable ? 'text-green-600' : 'text-red-600'}
                `}
              >
                {statusLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto">
          <div
            className="
              space-y-4
              p-4
              md:space-y-5
              md:p-6
              lg:p-7
            "
          >
            <div
              className="
                grid
                gap-4
                md:grid-cols-[1fr_200px]
                md:gap-5
                lg:grid-cols-[1fr_220px]
              "
            >
              <div className="flex flex-col gap-3 md:gap-4">
                {location.address && (
                  <div
                    className="
                      rounded-2xl
                      bg-slate-50
                      p-3.5
                      md:p-4
                    "
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          bg-[#0F2F6D]/10
                          md:h-10
                          md:w-10
                        "
                      >
                        <LocationIcon className="h-4 w-4 md:h-5 md:w-5" />
                      </div>

                      <div className="min-w-0">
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
                          {t.locationDetail.location}
                        </p>

                        <p
                          className="
                            mt-1
                            text-xs
                            font-medium
                            leading-5
                            text-[#0F2F6D]
                            md:text-sm
                          "
                        >
                          {location.address}
                        </p>

                        {location.province?.name && (
                          <p
                            className="
                              mt-1
                              text-xs
                              text-slate-500
                              md:text-sm
                            "
                          >
                            {location.province.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {machineCode && (
                  <div
                    className="
                      rounded-2xl
                      bg-slate-50
                      p-3.5
                      md:p-4
                    "
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          overflow-hidden
                          rounded-xl
                          bg-[#0F2F6D]/10
                          md:h-10
                          md:w-10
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

                      <div className="min-w-0">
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
                          {t.locationDetail.machineCode}
                        </p>

                        <p
                          className="
                            mt-1
                            truncate
                            text-xs
                            font-semibold
                            text-slate-700
                            md:text-sm
                          "
                        >
                          {machineCode}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {openingHours && (
                  <div
                    className="
                      rounded-2xl
                      bg-slate-50
                      p-3.5
                      md:p-4
                    "
                  >
                    <div className="flex items-center gap-3">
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
                          md:h-10
                          md:w-10
                        "
                      >
                        <ClockIcon className="h-4 w-4 text-[#0F2F6D] md:h-5 md:w-5" />
                      </div>

                      <div className="min-w-0">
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
                          {t.locationDetail.openingHours}
                        </p>

                        <p
                          className="
                            mt-1
                            truncate
                            text-xs
                            font-semibold
                            text-[#0F2F6D]
                            md:text-sm
                          "
                        >
                          {openingHours}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {vending && (
                  <div
                    className="
                      rounded-2xl
                      bg-slate-50
                      p-3.5
                      md:p-4
                    "
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          md:h-10
                          md:w-10
                          ${isMachineOnline ? 'bg-green-100' : 'bg-red-100'}
                        `}
                      >
                        <span
                          className={`
                            h-3
                            w-3
                            rounded-full
                            ${isMachineOnline ? 'bg-green-500' : 'bg-red-500'}
                          `}
                        />
                      </div>

                      <div className="min-w-0">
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
                          {t.locationDetail.machineStatus}
                        </p>

                        <p
                          className="
                            mt-1
                            text-xs
                            font-semibold
                            text-slate-700
                            md:text-sm
                          "
                        >
                          {machineStatusLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="
                  order-first
                  overflow-hidden
                  rounded-2xl
                  bg-slate-50
                  md:order-last
                "
              >
                <img
                  src={machineImage}
                  alt={`${locationName} ${t.locationCard.waterVendingMachine}`}
                  className="
                    h-[280px]
                    w-full
                    object-contain
                    p-3
                    sm:h-[320px]
                    md:h-full
                    md:min-h-[220px]
                    md:p-2
                  "
                  onError={(event) => {
                    event.currentTarget.src = waterVendingMachine;
                  }}
                />
              </div>
            </div>

            <div>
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
                {t.locationDetail.waterAvailability}
              </p>

              <div
                className={`
                  mt-2
                  rounded-2xl
                  p-3.5
                  md:p-4
                  ${isAvailable ? 'bg-green-50' : 'bg-red-50'}
                `}
              >
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-3
                  "
                >
                  <div
                    className="
                      flex
                      min-w-0
                      items-center
                      gap-3
                    "
                  >
                    <div
                      className={`
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        md:h-10
                        md:w-10
                        ${isAvailable ? 'bg-green-100' : 'bg-red-100'}
                      `}
                    >
                      <span
                        className={`
                          h-3
                          w-3
                          rounded-full
                          ${isAvailable ? 'bg-green-500' : 'bg-red-500'}
                        `}
                      />
                    </div>

                    <div className="min-w-0">
                      <p
                        className={`
                          truncate
                          text-xs
                          font-semibold
                          md:text-sm
                          ${isAvailable ? 'text-green-700' : 'text-red-700'}
                        `}
                      >
                        {waterAvailabilityTitle}
                      </p>

                      <p
                        className="
                          mt-0.5
                          line-clamp-2
                          text-[11px]
                          leading-4
                          text-slate-500
                          md:text-xs
                        "
                      >
                        {waterAvailabilityDescription}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`
                      hidden
                      shrink-0
                      rounded-full
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      md:inline-flex
                      ${
                        isAvailable
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }
                    `}
                  >
                    {statusLabel}
                  </span>
                </div>
              </div>
            </div>

            {visiblePaymentMethods.length > 0 && (
              <div>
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
                  {t.locationDetail.paymentMethods}
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {visiblePaymentMethods.map((payment) => (
                    <span
                      key={payment.code}
                      className="
                        rounded-full
                        bg-[#0F2F6D]/10
                        px-3
                        py-1.5
                        text-xs
                        font-medium
                        text-[#0F2F6D]
                      "
                    >
                      {payment.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-0.5 md:pt-1">
              <button
                type="button"
                onClick={handleOpenGoogleMaps}
                className="
                  flex
                  min-h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-[#0F2F6D]
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  transition
                  hover:bg-[#0f4fcf]
                  hover:shadow-md
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#0F2F6D]/40
                  focus:ring-offset-2
                  active:scale-[0.99]
                  md:px-5
                  md:py-3.5
                "
              >
                <LocationIcon className="h-5 w-5 text-white" />
                <span>{t.locationDetail.openGoogleMaps}</span>
              </button>

              <p
                className="
                  mt-2
                  px-4
                  text-center
                  text-[11px]
                  leading-5
                  text-slate-400
                  md:mt-3
                  md:text-xs
                "
              >
                {t.locationDetail.directions}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LocationIcon = ({ className = '' }: IconProps) => {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`
        h-5
        w-5
        shrink-0
        text-[#0F2F6D]
        ${className}
      `}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
};

export const ClockIcon = ({ className = '' }: IconProps) => {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`
        h-4
        w-4
        shrink-0
        text-[#0F2F6D]
        ${className}
      `}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
};

export const ArrowIcon = () => {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 4l5 6-5 6" />
    </svg>
  );
};

export default LocationDetail;
