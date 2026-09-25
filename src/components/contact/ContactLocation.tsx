import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexContactSections,
  pickOfficeDetails,
  pickSafeExternalUrl,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';

// Matches the admin's contact-icons.ts select options — keep in sync.
const CONTACT_ICONS: Record<string, LucideIcon> = {
  Phone,
  Mail,
  MapPin,
  Clock,
};

function resolveContactIcon(
  icon: string | undefined,
  fallback: LucideIcon
): LucideIcon {
  return (icon && CONTACT_ICONS[icon]) || fallback;
}

type OfficeDetailItem = {
  icon?: string;
  title: string;
  lines: string[];
};

const fallbackMapQuery =
  'SAAT R&D Center Kork Klang Sen Sok Phnom Penh Cambodia';

const fallbackDirectionsUrl = 'https://maps.app.goo.gl/kEy1XUNZAs5KPt8JA';

export default function ContactLocation() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const locationSection =
    indexContactSections(sections).get('contact-location');

  const translation = pickTranslationStrict(locationSection, language);

  const contentJson = (translation?.contentJson || {}) as {
    details?: unknown;
    mapQuery?: string;
    directionsUrl?: string;
    addressLine1?: string;
    addressLine2?: string;
  };

  const badge = pickString(translation?.subtitle, t.contactLocation.badge);
  const title = pickString(translation?.title, t.contactLocation.title);
  const description = pickString(
    translation?.description,
    t.contactLocation.description
  );

  const addressLine1 = pickString(
    contentJson.addressLine1,
    t.contactLocation.addressLine1
  );
  const addressLine2 = pickString(
    contentJson.addressLine2,
    t.contactLocation.addressLine2
  );
  const address = `${addressLine1} ${addressLine2}`;

  const mapQuery = pickString(contentJson.mapQuery, fallbackMapQuery);
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  const directionsUrl =
    pickSafeExternalUrl(contentJson.directionsUrl) || fallbackDirectionsUrl;

  const getDirections = pickString(
    translation?.buttonText,
    t.contactLocation.getDirections
  );

  const fallbackDetails: OfficeDetailItem[] = [
    {
      icon: 'Clock',
      title: t.contactLocation.businessHours,
      lines: [t.contactLocation.days, t.contactLocation.hours],
    },
    {
      icon: 'Phone',
      title: t.contactLocation.contact,
      lines: [t.contactLocation.phone, t.contactLocation.email],
    },
  ];

  const details = pickOfficeDetails(contentJson.details, fallbackDetails);

  return (
    <section className="bg-[#F4FBF9]">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#247D72] md:text-sm">
            {badge}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#183331] md:text-4xl">
            {title}
          </h2>

          <p className="mt-2 text-sm text-[#607572] md:text-base">{address}</p>

          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#607572] md:text-base md:leading-7">
            {description}
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white shadow-sm md:rounded-3xl lg:grid-cols-[1.6fr_0.8fr]">
          <div className="relative h-[320px] md:h-[400px] lg:h-[450px]">
            <iframe
              src={mapEmbedUrl}
              title={t.contactLocation.mapTitle}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:p-8 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#247D72]">
                {t.contactLocation.selectedLocation}
              </p>

              <h3 className="mt-3 text-xl font-bold text-[#183331] md:text-2xl">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#607572] md:text-base">
                {addressLine1}
                <br />
                {addressLine2}
              </p>

              <div className="mt-7 space-y-5">
                {details.map((detail, index) => {
                  const defaultIcon =
                    CONTACT_ICONS[
                      fallbackDetails[index % fallbackDetails.length]?.icon ??
                        ''
                    ] ?? MapPin;
                  const Icon = resolveContactIcon(detail.icon, defaultIcon);

                  return (
                    <div key={detail.title} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DDF3EF] text-[#247D72]">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#183331]">
                          {detail.title}
                        </p>

                        <p className="mt-1 text-sm leading-6 text-[#607572]">
                          {detail.lines.map((line, lineIndex) => (
                            <span key={line}>
                              {lineIndex > 0 && <br />}
                              {line}
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('CONTACT_CLICK', {
                  method: 'get_directions',
                  href: directionsUrl,
                })
              }
              className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-[#33A897] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2"
            >
              {getDirections}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
