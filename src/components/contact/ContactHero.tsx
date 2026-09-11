import { useLanguage } from '../../contexts/LanguageContext';

export default function ContactHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#c2e1ff] via-white to-[#c2e1ff]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#003178]/10 px-4 py-2 text-sm font-medium text-[#0f2f6d]">
            {t.contactHero.badge}
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#0f2f6d] md:text-5xl lg:text-6xl">
            {t.contactHero.title}
            <span className="block text-[#1769e8]">
              {t.contactHero.titleHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-900 md:text-base md:leading-7 lg:text-lg">
            {t.contactHero.description}
          </p>
        </div>
      </div>
    </section>
  );
}
