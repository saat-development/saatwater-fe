import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexContactSections,
  pickContactInfoItems,
  pickSafeContactHref,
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

type ContactInfoCmsItem = {
  icon?: string;
  title: string;
  value: string;
  description: string;
  href?: string;
  action?: string;
};

export default function ContactInfo() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const infoSection = indexContactSections(sections).get('contact-info');

  const translation = pickTranslationStrict(infoSection, language);

  const contentJson = (translation?.contentJson || {}) as { items?: unknown };

  const badge = pickString(translation?.subtitle, t.contactInfo.badge);
  const title = pickString(translation?.title, t.contactInfo.title);
  const description = pickString(
    translation?.description,
    t.contactInfo.description
  );

  const fallbackItems: ContactInfoCmsItem[] = [
    {
      icon: 'Phone',
      title: t.contactInfo.callUs.title,
      value: '+855 12 345 678',
      description: t.contactInfo.callUs.description,
      href: 'tel:+85512345678',
      action: t.contactInfo.callUs.action,
    },
    {
      icon: 'Mail',
      title: t.contactInfo.emailUs.title,
      value: 'info@saatwater.com',
      description: t.contactInfo.emailUs.description,
      href: 'mailto:info@saatwater.com',
      action: t.contactInfo.emailUs.action,
    },
    {
      icon: 'MapPin',
      title: t.contactInfo.visitUs.title,
      value: 'SAAT R&D Center',
      description: t.contactInfo.visitUs.description,
      href: 'https://maps.app.goo.gl/kEy1XUNZAs5KPt8JA',
      action: t.contactInfo.visitUs.action,
    },
  ];

  const contactInfo = pickContactInfoItems(contentJson.items, fallbackItems);

  return (
    <section className="border-b border-[#D9E8E5] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
            {badge}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#183331] sm:text-4xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
            {description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {contactInfo.map((item, index) => {
            const href = pickSafeContactHref(item.href, '#');
            const isExternal = href.startsWith('http');
            const defaultIcon =
              CONTACT_ICONS[
                fallbackItems[index % fallbackItems.length]?.icon ?? ''
              ] ?? Phone;
            const Icon = resolveContactIcon(item.icon, defaultIcon);

            return (
              <a
                key={item.title}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                onClick={() =>
                  trackEvent('CONTACT_CLICK', { method: item.title, href })
                }
                className="group rounded-2xl border border-[#D9E8E5] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-md hover:shadow-[#247D72]/10 md:p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDF3EF] text-[#247D72] transition-colors duration-200 group-hover:bg-[#33A897] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-[#247D72] md:text-sm">
                    {item.title}
                  </p>
                </div>

                <p className="mt-2 break-words text-base font-bold text-[#183331] md:text-lg">
                  {item.value}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#607572]">
                  {item.description}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F4] px-4 py-2 text-sm font-semibold text-[#247D72] transition-colors group-hover:bg-[#DDF3EF] group-hover:text-[#33A897]">
                  {pickString(item.action, '').replace(/\s*→\s*$/, '')}
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
