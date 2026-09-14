import { useLanguage } from '../../contexts/LanguageContext';

export default function ContactHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#DDF3EF] via-white to-[#DDF3EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-medium text-[#247D72]">
            {t.contactHero.badge}
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#183331] md:text-5xl lg:text-6xl">
            {t.contactHero.title}
            <span className="block text-[#33A897]">
              {t.contactHero.titleHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-[#607572] md:text-base md:leading-7 lg:text-lg">
            {t.contactHero.description}
          </p>
        </div>
      </div>
    </section>
  );
}
