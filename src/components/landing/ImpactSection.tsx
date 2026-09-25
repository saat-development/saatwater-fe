import { motion } from 'framer-motion';
import { Droplets, Leaf, Recycle } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexHomeSections,
  pickImpactStats,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { ImpactContentJson } from '../../types/content';

const icons = [Leaf, Droplets, Recycle];

/**
 * The admin's Coverage Text field is a plain textarea — there's no rich-text
 * UI for bold. Editors can still mark emphasis by wrapping words in
 * **double asterisks** (e.g. "Available in **3,000+ kiosks** across
 * **25 provinces**"), and this renders those segments the same bold/white
 * style the static fallback uses. Plain text with no markup renders as-is.
 */
function renderCoverageText(text: string) {
  const segments = text.split(/\*\*(.+?)\*\*/g);

  return segments.map((segment, index) =>
    index % 2 === 1 ? (
      <span key={index} className="font-semibold text-white">
        {segment}
      </span>
    ) : (
      segment
    )
  );
}

export default function ImpactSection() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const impactSection = indexHomeSections(sections).get('home-impact');

  const translation = pickTranslationStrict(impactSection, language);

  const contentJson = (translation?.contentJson || {}) as ImpactContentJson;

  const s = t.home.impactSection;

  const badge = pickString(translation?.subtitle, s.badge);
  const title = pickString(translation?.title, s.title);
  const title2 = pickString(
    contentJson.title2 ?? contentJson.titleHighlight,
    s.title2
  );
  const description = pickString(translation?.description, s.description);

  // The admin's Coverage Text is a single free-text sentence, unlike the
  // static fallback which composes coverage/kiosks/provinces/country as
  // separately styled spans — so a CMS value replaces the whole sentence
  // rather than filling in one of the pieces.
  const rawCoverageText = contentJson.coverage ?? contentJson.coverageText;

  const cmsCoverageText =
    typeof rawCoverageText === 'string' && rawCoverageText
      ? rawCoverageText
      : undefined;

  const coverage = pickString(undefined, s.coverage);
  const kiosks = pickString(undefined, s.kiosks);
  const provinces = pickString(undefined, s.provinces);
  const country = pickString(undefined, s.country);
  const closing = pickString(
    contentJson.closing ?? contentJson.closingText,
    s.closing
  );

  const staticStats = [
    {
      value: '100%',
      label: s.positiveImpact,
      description: s.positiveImpactDescription,
    },
    {
      value: '3,000+',
      label: s.waterKiosks,
      description: s.waterKiosksDescription,
    },
    {
      value: '50% – 70%',
      label: s.costSavings,
      description: s.costSavingsDescription,
    },
  ];

  const impactStats = pickImpactStats<{
    value: string;
    label: string;
    description: string;
  }>(contentJson.stats, staticStats).map((stat, index) => ({
    ...stat,
    icon: icons[index % icons.length],
  }));

  return (
    <section className="relative overflow-hidden bg-[#247D72] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-[#5CC7B8]/25 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#DDF3EF]/15 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
            {badge}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}

            <span className="block text-[#DDF3EF]">{title2}</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-8 max-w-3xl text-center sm:mt-10"
        >
          <p className="text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            {cmsCoverageText ? (
              renderCoverageText(cmsCoverageText)
            ) : (
              <>
                {coverage}

                <span className="font-semibold text-white"> {kiosks} </span>

                <span className="font-semibold text-white"> {provinces} </span>

                {country}
              </>
            )}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-white/20 bg-white/[0.12] p-5 text-center shadow-lg shadow-[#183331]/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.17] sm:p-6 lg:p-7"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-white">
                  <Icon className="h-6 w-6 text-[#DDF3EF] transition-colors duration-300 group-hover:text-[#33A897]" />
                </div>

                <p className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>

                <h3 className="mx-auto mt-2 max-w-xs text-sm font-semibold leading-5 text-white sm:text-base">
                  {stat.label}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-10 max-w-3xl text-center sm:mt-12"
        >
          <p className="text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            {closing}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
