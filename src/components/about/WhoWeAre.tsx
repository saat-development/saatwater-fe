import {
  Award,
  Building2,
  Globe,
  Heart,
  Lightbulb,
  ShieldCheck,
  Star,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickCardItems,
  pickString,
  pickStringArray,
  pickTranslationStrict,
} from '../../lib/content';
import type { AboutWhoWeAreContentJson } from '../../types/content';

import waterVendingTwo from '../../assets/images/products/water-vending-2.webp';

// Matches the admin's card-icons.ts select options — keep in sync.
const CARD_ICONS: Record<string, LucideIcon> = {
  Building2,
  Lightbulb,
  Users,
  Award,
  Globe,
  Heart,
  ShieldCheck,
  Star,
  Target,
  Zap,
};

function resolveCardIcon(
  icon: string | undefined,
  fallback: LucideIcon
): LucideIcon {
  return (icon && CARD_ICONS[icon]) || fallback;
}

export default function WhoWeAre() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const whoWeAreSection = indexAboutSections(sections).get('about-who-we-are');

  const translation = pickTranslationStrict(whoWeAreSection, language);

  const contentJson = (translation?.contentJson ||
    {}) as AboutWhoWeAreContentJson;

  const cmsImage = useMediaUrl(whoWeAreSection?.primaryMediaId);

  const image = cmsImage ?? waterVendingTwo;

  const badge = pickString(translation?.subtitle, t.aboutWhoWeAre.badge);
  const title = pickString(translation?.title, t.aboutWhoWeAre.title);
  const description1 = pickString(
    translation?.description,
    t.aboutWhoWeAre.description1
  );

  // A row saved before the descriptions[] rework may still have the legacy
  // description2/description3 fields instead — see WhoWeAreEditor's own
  // parseRoot() for the same fallback.
  const legacyDescriptions = [
    contentJson.description2,
    contentJson.description3,
  ].filter((value): value is string => Boolean(value && value.trim()));

  const staticDescriptions = [
    t.aboutWhoWeAre.description2,
    t.aboutWhoWeAre.description3,
  ];

  const additionalDescriptions = pickStringArray(
    contentJson.descriptions,
    legacyDescriptions.length ? legacyDescriptions : staticDescriptions
  );

  const staticCards = [
    {
      icon: 'Building2',
      title: t.aboutWhoWeAre.cards.cambodiaBased.title,
      description: t.aboutWhoWeAre.cards.cambodiaBased.description,
    },
    {
      icon: 'Lightbulb',
      title: t.aboutWhoWeAre.cards.smartInnovation.title,
      description: t.aboutWhoWeAre.cards.smartInnovation.description,
    },
    {
      icon: 'Users',
      title: t.aboutWhoWeAre.cards.creatingOpportunities.title,
      description: t.aboutWhoWeAre.cards.creatingOpportunities.description,
    },
  ];

  const cards = pickCardItems(contentJson.cards, staticCards).map(
    (card, index) => ({
      ...card,
      Icon: resolveCardIcon(
        card.icon,
        CARD_ICONS[staticCards[index % staticCards.length]?.icon] ?? Building2
      ),
    })
  );

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] shadow-md md:h-[360px] lg:h-[420px]">
            <img
              src={image}
              alt={t.aboutWhoWeAre.imageAlt}
              onError={(event) => {
                const img = event.currentTarget;

                if (img.src !== waterVendingTwo) {
                  img.src = waterVendingTwo;
                }
              }}
              className="h-full w-full object-contain p-2 md:p-4 lg:p-6"
            />
          </div>

          <div>
            <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-semibold text-[#247D72]">
              {badge}
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#183331] md:text-3xl lg:text-4xl">
              {title}
            </h2>

            <div className="mt-6">
              <p className="text-base leading-7 text-[#607572] md:text-base lg:text-lg lg:leading-8">
                {description1}
              </p>

              {additionalDescriptions.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-5 text-base leading-7 text-[#607572] md:text-base lg:text-lg lg:leading-8"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 lg:mt-16">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 lg:p-7"
            >
              <card.Icon className="h-7 w-7 text-[#33A897]" />

              <h3 className="mt-4 text-lg font-semibold text-[#183331]">
                {card.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#607572]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
