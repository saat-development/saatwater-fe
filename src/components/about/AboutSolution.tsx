import { BriefcaseBusiness, Cpu, Handshake } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickCardItems,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CardsContentJson } from '../../types/content';

// static: ABOUT_SOLUTION cards only have title/description in the admin, no icon field
const SOLUTION_ICONS = [Cpu, BriefcaseBusiness, Handshake];

export default function AboutSolution() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const solutionSection = indexAboutSections(sections).get('about-solution');

  const translation = pickTranslationStrict(solutionSection, language);

  const contentJson = (translation?.contentJson || {}) as CardsContentJson;

  const badge = pickString(translation?.subtitle, t.aboutSolution.badge);
  const title = pickString(translation?.title, t.aboutSolution.title);
  const description = pickString(
    translation?.description,
    t.aboutSolution.description
  );

  const staticSolutions = [
    {
      title: t.aboutSolution.smartTechnology.title,
      description: t.aboutSolution.smartTechnology.description,
    },
    {
      title: t.aboutSolution.businessOpportunities.title,
      description: t.aboutSolution.businessOpportunities.description,
    },
    {
      title: t.aboutSolution.partnerships.title,
      description: t.aboutSolution.partnerships.description,
    },
  ];

  const solutions = pickCardItems(contentJson.items, staticSolutions).map(
    (solution, index) => ({
      ...solution,
      icon: SOLUTION_ICONS[index % SOLUTION_ICONS.length],
    })
  );

  return (
    <section id="our-solutions" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-semibold text-[#247D72]">
            {badge}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#183331] md:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-4 text-base leading-7 text-[#607572] md:text-lg md:leading-8">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.title}
                className="rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-md hover:shadow-[#247D72]/10 md:p-7 lg:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF3EF] text-[#33A897]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-bold leading-7 text-[#183331]">
                  {solution.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#607572] md:text-base md:leading-8">
                  {solution.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
