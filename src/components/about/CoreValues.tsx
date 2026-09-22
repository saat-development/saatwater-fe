import {
  Accessibility,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickCardItems,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CardsContentJson } from '../../types/content';

// static: ABOUT_CORE_VALUE cards only have title/description in the admin, no icon field
const VALUE_ICONS = [Lightbulb, Accessibility, TrendingUp, ShieldCheck];
// SAAT is a fixed brand acronym, not translated text — every card's badge
// letter stays S/A/A/T by position regardless of language or CMS content.
const VALUE_LETTERS = ['S', 'A', 'A', 'T'];

export default function CoreValues() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const coreValueSection = indexAboutSections(sections).get('ABOUT_CORE_VALUE');

  const translation = pickTranslationStrict(coreValueSection, language);

  const contentJson = (translation?.contentJson || {}) as CardsContentJson;

  const badge = pickString(translation?.subtitle, t.coreValues.badge);
  const title = pickString(translation?.title, t.coreValues.title);
  const description = pickString(
    translation?.description,
    t.coreValues.description
  );

  const staticValues = [
    {
      title: t.coreValues.smartInnovation.title,
      description: t.coreValues.smartInnovation.description,
    },
    {
      title: t.coreValues.accessibility.title,
      description: t.coreValues.accessibility.description,
    },
    {
      title: t.coreValues.advancementEmpowerment.title,
      description: t.coreValues.advancementEmpowerment.description,
    },
    {
      title: t.coreValues.trustTransparencySustainability.title,
      description: t.coreValues.trustTransparencySustainability.description,
    },
  ];

  const values = pickCardItems(contentJson.items, staticValues).map(
    (value, index) => ({
      ...value,
      letter: VALUE_LETTERS[index % VALUE_LETTERS.length],
      icon: VALUE_ICONS[index % VALUE_ICONS.length],
    })
  );

  return (
    <section className="bg-[#F4FBF9] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-semibold text-[#247D72]">
            {badge}
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#183331] md:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#607572] md:text-base md:leading-8">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-7">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={`${value.letter}-${value.title}`}
                className="group rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-md hover:shadow-[#247D72]/10 md:p-7 lg:p-8"
              >
                <div className="flex items-start gap-4 md:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#33A897] text-xl font-bold text-white transition-colors duration-300 group-hover:bg-[#247D72] md:h-16 md:w-16 md:text-2xl">
                    {value.letter}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-2">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#33A897]" />

                      <h3 className="text-lg font-bold leading-6 text-[#183331] md:text-xl">
                        {value.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-[#607572] md:text-base md:leading-8">
                      {value.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
