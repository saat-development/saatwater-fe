import { useLanguage } from '../../contexts/LanguageContext';

export default function ProductHero() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F4FBF9]">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 md:py-10 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#247D72] sm:text-sm">
            {t.marketplace.hero.badge}
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#183331] sm:text-4xl lg:text-5xl">
            {t.marketplace.hero.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#607572] sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
            {t.marketplace.hero.description}
          </p>
        </div>
      </div>
    </section>
  );
}
