import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';

export default function ProductDetailCTA() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F4FBF9] py-10 sm:py-12 md:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-r from-[#247D72] to-[#33A897] px-6 py-9 text-center sm:px-8 sm:py-11 md:px-10 md:py-12 lg:px-14 lg:py-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#DDF3EF]">
            {t.productDetailCTA.badge}
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {t.productDetailCTA.title}
            <span className="block text-[#DDF3EF]">
              {t.productDetailCTA.titleHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            {t.productDetailCTA.description}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/products#products"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#247D72] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4FBF9] hover:shadow-lg sm:w-auto"
            >
              {t.productDetailCTA.exploreProducts}

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              {t.productDetailCTA.talkToTeam}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
