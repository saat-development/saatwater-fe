import { useEffect } from 'react';

import { useLanguage } from '../../contexts/LanguageContext';

export default function TermsOfService() {
  const { t } = useLanguage();
  const { title, lastUpdated, intro, sections } = t.legal.termsOfService;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="mx-auto max-w-screen-md px-5 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#183331] sm:text-4xl">{title}</h1>

      <p className="mt-2 text-sm text-[#607572]">{lastUpdated}</p>

      <p className="mt-6 text-base leading-relaxed text-[#607572]">{intro}</p>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-xl font-semibold text-[#183331]">
              {section.heading}
            </h2>

            <p className="mt-2 text-base leading-relaxed text-[#607572]">
              {section.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
