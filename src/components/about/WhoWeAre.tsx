import { Building2, Lightbulb, Users } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';

import waterVendingTwo from '../../assets/images/products/water-vending-2.webp';

export default function WhoWeAre() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const whoWeAreSection = indexAboutSections(sections).get('ABOUT_WHO_WE_ARE');

  const translation = pickTranslationStrict(whoWeAreSection, language);

  const badge = pickString(translation?.subtitle, t.aboutWhoWeAre.badge);
  const title = pickString(translation?.title, t.aboutWhoWeAre.title);
  const description1 = pickString(
    translation?.description,
    t.aboutWhoWeAre.description1
  );

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] shadow-md md:h-[360px] lg:h-[420px]">
            <img
              src={waterVendingTwo}
              alt={t.aboutWhoWeAre.imageAlt}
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

              {/* static: ABOUT_WHO_WE_ARE is admin-text-only (subtitle/title/description), no 2nd/3rd paragraph field */}
              <p className="mt-5 text-base leading-7 text-[#607572] md:text-base lg:text-lg lg:leading-8">
                {t.aboutWhoWeAre.description2}
              </p>

              <p className="mt-5 text-base leading-7 text-[#607572] md:text-base lg:text-lg lg:leading-8">
                {t.aboutWhoWeAre.description3}
              </p>
            </div>
          </div>
        </div>

        {/* static: same reason as above — no admin field for these 3 cards */}
        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 lg:mt-16">
          <div className="rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 lg:p-7">
            <Building2 className="h-7 w-7 text-[#33A897]" />

            <h3 className="mt-4 text-lg font-semibold text-[#183331]">
              {t.aboutWhoWeAre.cards.cambodiaBased.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#607572]">
              {t.aboutWhoWeAre.cards.cambodiaBased.description}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 lg:p-7">
            <Lightbulb className="h-7 w-7 text-[#33A897]" />

            <h3 className="mt-4 text-lg font-semibold text-[#183331]">
              {t.aboutWhoWeAre.cards.smartInnovation.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#607572]">
              {t.aboutWhoWeAre.cards.smartInnovation.description}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 lg:p-7">
            <Users className="h-7 w-7 text-[#33A897]" />

            <h3 className="mt-4 text-lg font-semibold text-[#183331]">
              {t.aboutWhoWeAre.cards.creatingOpportunities.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#607572]">
              {t.aboutWhoWeAre.cards.creatingOpportunities.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
