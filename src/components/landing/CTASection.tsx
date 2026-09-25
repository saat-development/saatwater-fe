import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexHomeSections,
  pickSafeInternalPath,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CtaContentJson } from '../../types/content';

export default function CTASection() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const ctaSection = indexHomeSections(sections).get('home-cta');

  const translation = pickTranslationStrict(ctaSection, language);

  const contentJson = (translation?.contentJson || {}) as CtaContentJson;

  const badge = pickString(translation?.subtitle, t.cta.badge);
  const title = pickString(translation?.title, t.cta.title);
  const titleHighlight = pickString(contentJson.titleHighlight, t.cta.title2);
  const description = pickString(translation?.description, t.cta.description);

  const exploreText = pickString(translation?.buttonText, t.cta.explore);
  const exploreUrl = pickSafeInternalPath(translation?.buttonUrl, '/products');

  const contactText = pickString(
    contentJson.secondaryButtonText,
    t.cta.contactUs
  );
  const contactUrl = pickSafeInternalPath(
    contentJson.secondaryButtonUrl,
    '/contact'
  );

  return (
    <section className="bg-[#F4FBF9] py-10 sm:py-12 md:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#247D72] to-[#33A897] px-6 py-9 sm:px-8 sm:py-11 md:px-10 md:py-12 lg:px-14 lg:py-14"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

            <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#DDF3EF]/15 blur-3xl" />

            <div className="absolute left-[45%] top-8 h-2 w-2 rounded-full bg-white/20" />

            <div className="absolute bottom-10 left-[38%] h-3 w-3 rounded-full bg-white/10" />

            <div className="absolute right-[35%] top-16 h-1.5 w-1.5 rounded-full bg-white/30" />
          </div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
              rotate: -5,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="pointer-events-none absolute right-[-70px] top-1/2 hidden h-56 w-56 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 sm:flex md:right-8 md:h-64 md:w-64 lg:right-16 lg:h-72 lg:w-72"
          >
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/15 bg-white/5 md:h-44 md:w-44 lg:h-52 lg:w-52">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/10 md:h-28 md:w-28 lg:h-32 lg:w-32">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-11 w-11 text-white md:h-12 md:w-12 lg:h-14 lg:w-14"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3s-5.5 5.5-5.5 10.2A5.5 5.5 0 0 0 12 18.7a5.5 5.5 0 0 0 5.5-5.5C17.5 8.5 12 3 12 3Z"
                  />

                  <path strokeLinecap="round" d="M9.5 14.5a3 3 0 0 0 2.5 1.5" />
                </svg>
              </div>
            </div>
          </motion.div>

          <div className="relative z-10 max-w-xl md:max-w-[58%] lg:max-w-lg">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.1,
              }}
              className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#DDF3EF]"
            >
              {badge}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.15,
              }}
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {title} <span className="text-[#DDF3EF]">{titleHighlight}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.25,
              }}
              className="mt-4 max-w-md text-sm leading-6 text-white/80 sm:text-base sm:leading-7"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.35,
              }}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to={exploreUrl}
                onClick={() =>
                  trackEvent('CTA_CLICK', {
                    section: 'home-cta',
                    target: exploreUrl,
                  })
                }
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#247D72] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4FBF9] hover:shadow-lg sm:w-auto"
              >
                {exploreText}

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to={contactUrl}
                onClick={() =>
                  trackEvent('CTA_CLICK', {
                    section: 'home-cta',
                    target: contactUrl,
                  })
                }
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
              >
                <Phone className="h-4 w-4" />

                {contactText}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
