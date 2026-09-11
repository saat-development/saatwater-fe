import { Lightbulb, Leaf, Wallet } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';

export default function AboutPurpose() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F7F9FF] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8 lg:px-10">
        <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0F2F6D] shadow-sm">
          {t.aboutPurpose.badge}
        </span>

        <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0F2F6D] md:text-4xl lg:text-5xl">
          {t.aboutPurpose.title}
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-8 text-slate-600 md:text-xl">
          {t.aboutPurpose.description}
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-14 lg:gap-7">
          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-7 lg:p-8">
            <Lightbulb className="mx-auto h-8 w-8 text-[#1769E8]" />

            <h3 className="mt-4 font-semibold text-[#0F2F6D]">
              {t.aboutPurpose.simpler.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
              {t.aboutPurpose.simpler.description}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-7 lg:p-8">
            <Wallet className="mx-auto h-8 w-8 text-[#1769E8]" />

            <h3 className="mt-4 font-semibold text-[#0F2F6D]">
              {t.aboutPurpose.affordable.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
              {t.aboutPurpose.affordable.description}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-7 lg:p-8">
            <Leaf className="mx-auto h-8 w-8 text-[#1769E8]" />

            <h3 className="mt-4 font-semibold text-[#0F2F6D]">
              {t.aboutPurpose.sustainable.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
              {t.aboutPurpose.sustainable.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
