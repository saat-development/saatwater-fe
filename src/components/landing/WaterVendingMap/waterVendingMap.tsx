import { APIProvider } from '@vis.gl/react-google-maps';

import { useLanguage } from '../../../contexts/LanguageContext';
import { usePublicContent } from '../../../hooks/usePublicContent';
import {
  indexHomeSections,
  pickString,
  pickTranslationStrict,
} from '../../../lib/content';
import type { VendingLocatorContentJson } from '../../../types/content';

import WaterVendingMapContent from './WaterVendingMapContent';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export default function WaterVendingMap() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const mapSection = indexHomeSections(sections).get('home-water-vending-map');

  const translation = pickTranslationStrict(mapSection, language);

  const contentJson = (translation?.contentJson ||
    {}) as VendingLocatorContentJson;

  const findLocation = translation?.subtitle || t.waterVendingMap.findLocation;
  const title = translation?.title || t.waterVendingMap.title;
  const title2 = pickString(
    contentJson.titleHighlight,
    t.waterVendingMap.title2
  );
  const description = translation?.description || t.waterVendingMap.description;

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <section className="bg-[#F4FBF9]">
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-10
            md:px-8
            md:py-14
            lg:px-12
            lg:py-20
          "
        >
          <div className="mb-6 text-center md:mb-8 lg:mb-10">
            <p
              className="
                text-[11px]
                font-semibold
                uppercase
                tracking-wider
                text-[#247D72]
                md:text-xs
                lg:text-sm
              "
            >
              {findLocation}
            </p>

            <h2
              className="
                mt-2
                text-2xl
                font-bold
                leading-tight
                text-[#183331]
                md:text-3xl
                lg:text-4xl
              "
            >
              {title}
              <br className="md:hidden" />
              <span className="text-[#33A897]">{title2}</span>
            </h2>

            <p
              className="
                mx-auto
                mt-3
                max-w-2xl
                text-xs
                leading-5
                text-[#607572]
                md:text-sm
                md:leading-6
                lg:text-base
                lg:leading-7
              "
            >
              {description}
            </p>
          </div>

          <div
            className="
              flex
              min-h-[420px]
              items-center
              justify-center
              rounded-xl
              border
              border-[#D9E8E5]
              bg-white
              p-6
              text-center
              shadow-sm
              md:min-h-[520px]
              md:rounded-2xl
              lg:min-h-[600px]
              lg:rounded-3xl
            "
          >
            <div className="max-w-md">
              <div
                className="
                  mx-auto
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-[#DDF3EF]
                  text-[#33A897]
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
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
                  mt-4
                  text-base
                  font-semibold
                  text-[#183331]
                  md:text-lg
                "
              >
                {t.waterVendingMap.mapUnavailable}
              </h3>

              <p
                className="
                  mt-2
                  text-xs
                  leading-5
                  text-[#607572]
                  md:text-sm
                  md:leading-6
                "
              >
                {t.waterVendingMap.mapNotConfigured}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <section className="bg-[#F4FBF9]">
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-10
            md:px-8
            md:py-14
            lg:px-12
            lg:py-20
          "
        >
          <div
            className="
              mb-6
              text-center
              md:mb-8
              lg:mb-10
            "
          >
            <p
              className="
                text-[11px]
                font-semibold
                uppercase
                tracking-wider
                text-[#247D72]
                md:text-xs
                lg:text-sm
              "
            >
              {findLocation}
            </p>

            <h2
              className="
                mt-2
                text-2xl
                font-bold
                leading-tight
                text-[#183331]
                md:text-3xl
                lg:text-4xl
              "
            >
              {title}
              <br className="md:hidden" />
              <span className="text-[#33A897]">{title2}</span>
            </h2>

            <p
              className="
                mx-auto
                mt-3
                max-w-2xl
                text-xs
                leading-5
                text-[#607572]
                md:text-sm
                md:leading-6
                lg:text-base
                lg:leading-7
              "
            >
              {description}
            </p>
          </div>

          <WaterVendingMapContent />
        </div>
      </section>
    </APIProvider>
  );
}
