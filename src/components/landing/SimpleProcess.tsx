import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Droplets, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexHomeSections,
  pickCardItems,
  pickSafeInternalPath,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CardsContentJson } from '../../types/content';

const icons = [Droplets, Sparkles, CheckCircle2];

export default function SimpleProcess() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const processSection = indexHomeSections(sections).get('home-how-it-works');

  const translation = pickTranslationStrict(processSection, language);

  const contentJson = (translation?.contentJson || {}) as CardsContentJson;

  const s = t.home.simpleProcess;

  const badge = pickString(translation?.subtitle, s.badge);
  const title = pickString(translation?.title, s.title);
  const title2 = pickString(contentJson.titleHighlight, s.title2);
  const description = pickString(translation?.description, s.description);

  const discoverText = pickString(translation?.buttonText, s.discover);
  const discoverUrl = pickSafeInternalPath(
    translation?.buttonUrl,
    '/about#our-solutions'
  );

  const steps = pickCardItems<{ title: string; description: string }>(
    contentJson.items,
    s.steps
  );

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#DDF3EF]/70 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#DDF3EF]/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-[#D9E8E5] bg-[#DDF3EF] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#247D72]">
            {badge}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#183331] sm:text-4xl lg:text-5xl">
            {title} <span className="text-[#33A897]">{title2}</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
            {description}
          </p>
        </motion.div>

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-12 hidden h-px bg-[#D9E8E5] lg:block" />

          <div className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {steps.map((step, index) => {
              const Icon = icons[index % icons.length];

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                  }}
                  className="relative text-center"
                >
                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#D9E8E5] bg-white shadow-lg shadow-[#247D72]/5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF3EF]">
                      <Icon className="h-7 w-7 text-[#33A897]" />
                    </div>
                  </div>

                  <span className="absolute left-1/2 top-0 z-20 flex h-7 min-w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#247D72] px-2 text-[10px] font-bold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="mx-auto mt-5 max-w-sm">
                    <h3 className="text-lg font-bold text-[#183331] sm:text-xl">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#607572]">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="mx-auto mt-7 h-8 w-px bg-[#D9E8E5] md:hidden" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <Link
            to={discoverUrl}
            onClick={() =>
              trackEvent('CTA_CLICK', {
                section: 'home-how-it-works',
                target: discoverUrl,
              })
            }
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#247D72] transition-colors hover:text-[#33A897]"
          >
            {discoverText}

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
