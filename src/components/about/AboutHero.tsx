import { useLanguage } from '../../contexts/LanguageContext';

import aboutHero from '../../assets/images/about/about-hero.webp';

export default function AboutHero() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F4FBF9]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-20 lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-3 py-1.5 text-xs font-semibold uppercase text-[#247D72] md:px-4 md:py-2 md:text-sm">
            {t.aboutHero.badge}
          </span>

          <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#183331] md:mt-5 md:text-5xl lg:text-6xl">
            {t.aboutHero.title}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#607572] md:mt-6 md:text-base md:leading-7 lg:text-lg lg:leading-8">
            {t.aboutHero.description}
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#D9E8E5] bg-white shadow-md">
          <img
            src={aboutHero}
            alt={t.aboutHero.imageAlt}
            className="h-[240px] w-full object-cover md:h-[340px] lg:h-[400px]"
          />
        </div>
      </div>
    </section>
  );
}
