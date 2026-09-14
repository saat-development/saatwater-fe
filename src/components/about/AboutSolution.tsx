import { BriefcaseBusiness, Cpu, Handshake } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';

export default function AboutSolution() {
  const { t } = useLanguage();

  const solutions = [
    {
      icon: Cpu,
      title: t.aboutSolution.smartTechnology.title,
      description: t.aboutSolution.smartTechnology.description,
    },
    {
      icon: BriefcaseBusiness,
      title: t.aboutSolution.businessOpportunities.title,
      description: t.aboutSolution.businessOpportunities.description,
    },
    {
      icon: Handshake,
      title: t.aboutSolution.partnerships.title,
      description: t.aboutSolution.partnerships.description,
    },
  ];

  return (
    <section id="our-solutions" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-semibold text-[#247D72]">
            {t.aboutSolution.badge}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#183331] md:text-4xl lg:text-5xl">
            {t.aboutSolution.title}
          </h2>

          <p className="mt-4 text-base leading-7 text-[#607572] md:text-lg md:leading-8">
            {t.aboutSolution.description}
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
