import {
  Accessibility,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';

export default function CoreValues() {
  const { t } = useLanguage();

  const values = [
    {
      letter: t.coreValues.smartInnovation.letter,
      title: t.coreValues.smartInnovation.title,
      description: t.coreValues.smartInnovation.description,
      icon: Lightbulb,
    },
    {
      letter: t.coreValues.accessibility.letter,
      title: t.coreValues.accessibility.title,
      description: t.coreValues.accessibility.description,
      icon: Accessibility,
    },
    {
      letter: t.coreValues.advancementEmpowerment.letter,
      title: t.coreValues.advancementEmpowerment.title,
      description: t.coreValues.advancementEmpowerment.description,
      icon: TrendingUp,
    },
    {
      letter: t.coreValues.trustTransparencySustainability.letter,
      title: t.coreValues.trustTransparencySustainability.title,
      description: t.coreValues.trustTransparencySustainability.description,
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="bg-[#F7F9FF] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0F2F6D] shadow-sm">
            {t.coreValues.badge}
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0F2F6D] md:text-4xl lg:text-5xl">
            {t.coreValues.title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
            {t.coreValues.description}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-7">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={`${value.letter}-${value.title}`}
                className="group rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:p-7 lg:p-8"
              >
                <div className="flex items-start gap-4 md:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0F2F6D] text-xl font-bold text-white transition-colors duration-300 group-hover:bg-[#1769E8] md:h-16 md:w-16 md:text-2xl">
                    {value.letter}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-2">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#1769E8]" />

                      <h3 className="text-lg font-bold leading-6 text-[#0F2F6D] md:text-xl">
                        {value.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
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
