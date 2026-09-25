import { Lightbulb, Leaf, Wallet } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';

export default function AboutPurpose() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const purposeSection = indexAboutSections(sections).get('about-purpose');

  const translation = pickTranslationStrict(purposeSection, language);

  const badge = pickString(translation?.subtitle, t.aboutPurpose.badge);
  const title = pickString(translation?.title, t.aboutPurpose.title);
  const description = pickString(
    translation?.description,
    t.aboutPurpose.description
  );

  return (
    <section className="bg-[#F4FBF9] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8 lg:px-10">
        <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-semibold text-[#247D72]">
          {badge}
        </span>

        <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#183331] md:text-4xl lg:text-5xl">
          {title}
        </h2>

        <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-[#607572] md:text-base md:leading-8">
          {description}
        </p>

        {/*
          These 3 cards are static, not CMS-driven. The admin's ABOUT_PURPOSE
          editor (AboutPreviewEditor, shared with HOME_ABOUT_PREVIEW) only
          stores a flat contentJson.checklistItems: string[] — there's no
          per-card title/description field like ABOUT_SOLUTION/ABOUT_CORE_VALUE
          have. Making these dynamic needs a backend/admin schema change
          first (a Cards-shaped contentJson.items for this section); until
          then this is a deliberate scope limit, not a bug.
        */}
        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-14 lg:gap-7">
          <div className="rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm md:p-7 lg:p-8">
            <Lightbulb className="mx-auto h-8 w-8 text-[#33A897]" />

            <h3 className="mt-4 font-semibold text-[#183331]">
              {t.aboutPurpose.simpler.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#607572] md:text-base md:leading-7">
              {t.aboutPurpose.simpler.description}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm md:p-7 lg:p-8">
            <Wallet className="mx-auto h-8 w-8 text-[#33A897]" />

            <h3 className="mt-4 font-semibold text-[#183331]">
              {t.aboutPurpose.affordable.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#607572] md:text-base md:leading-7">
              {t.aboutPurpose.affordable.description}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm md:p-7 lg:p-8">
            <Leaf className="mx-auto h-8 w-8 text-[#33A897]" />

            <h3 className="mt-4 font-semibold text-[#183331]">
              {t.aboutPurpose.sustainable.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#607572] md:text-base md:leading-7">
              {t.aboutPurpose.sustainable.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
