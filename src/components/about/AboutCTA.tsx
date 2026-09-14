import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';

export default function AboutCTA() {
  const { t } = useLanguage();

  return (
    <section className="px-5 pb-14 md:px-8 md:pb-20 lg:px-10 lg:pb-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#247D72] to-[#33A897] px-5 py-10 text-center md:rounded-3xl md:px-10 md:py-14 lg:px-16 lg:py-16">
        <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
          {t.aboutCTA.title}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/80 md:mt-4 md:max-w-2xl md:text-base md:leading-7 lg:text-lg lg:leading-8">
          {t.aboutCTA.description}
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 md:mt-7 md:flex-row lg:mt-8">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#247D72] transition-colors duration-200 hover:bg-[#F4FBF9] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#247D72]"
          >
            {t.aboutCTA.exploreSolutions}
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
          >
            {t.aboutCTA.contactUs}
          </Link>
        </div>
      </div>
    </section>
  );
}
