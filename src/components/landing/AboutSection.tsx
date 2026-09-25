import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import aboutImage from '../../assets/images/about-water.png';
import { useLanguage } from '../../contexts/LanguageContext';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexHomeSections,
  pickSafeInternalPath,
  pickString,
  pickStringArray,
  pickTranslationStrict,
} from '../../lib/content';
import type { AboutContentJson } from '../../types/content';

export default function AboutSection() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const aboutSection = indexHomeSections(sections).get('home-about');

  const translation = pickTranslationStrict(aboutSection, language);

  const cmsImage = useMediaUrl(aboutSection?.primaryMediaId);

  const image = cmsImage ?? aboutImage;

  const contentJson = (translation?.contentJson || {}) as AboutContentJson;

  // CMS is the source of truth when it has content; static locale copy
  // is only used when the CMS section/translation is missing (backend
  // failure, no matching section, or no row for the active language).
  const badge = pickString(translation?.subtitle, t.home.aboutSection.badge);
  const title = pickString(translation?.title, t.home.aboutSection.title);
  const description = pickString(
    translation?.description,
    t.home.aboutSection.description
  );

  const learnMoreText = pickString(
    translation?.buttonText,
    t.home.aboutSection.learnMore
  );
  const learnMoreUrl = pickSafeInternalPath(translation?.buttonUrl, '/about');

  const staticHighlights = [
    t.home.aboutSection.highlight1,
    t.home.aboutSection.highlight2,
    t.home.aboutSection.highlight3,
  ];

  const highlights = pickStringArray(
    contentJson.highlights ?? contentJson.checklistItems,
    staticHighlights
  );

  const brand = pickString(contentJson.brand, t.home.aboutSection.brand);
  const solutionTitle = pickString(
    contentJson.solutionTitle,
    t.home.aboutSection.solutionTitle
  );

  return (
    <section className="relative overflow-hidden bg-[#F4FBF9] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#DDF3EF]/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
              <img
                src={image}
                alt={t.home.aboutSection.imageAlt}
                onError={(event) => {
                  const img = event.currentTarget;

                  if (img.src !== aboutImage) {
                    img.src = aboutImage;
                  }
                }}
                className="h-[300px] w-full object-cover sm:h-[380px] md:h-[430px] lg:h-[500px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#183331]/25 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-4 left-4 rounded-xl border border-[#D9E8E5] bg-white/95 p-4 shadow-xl backdrop-blur-sm sm:bottom-5 sm:left-5 sm:p-5"
            >
              <p className="text-xs font-medium text-[#607572]">{brand}</p>

              <p className="mt-1 text-sm font-bold text-[#247D72] sm:text-base">
                {solutionTitle}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="pt-4 md:pt-0"
          >
            <span className="inline-flex rounded-full border border-[#D9E8E5] bg-[#DDF3EF] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#247D72]">
              {badge}
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#183331] sm:text-4xl lg:text-[42px]">
              {title}
            </h2>

            <p className="mt-5 text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
              {description}
            </p>

            <div className="mt-6 space-y-3">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF3EF]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#33A897]" />
                  </div>

                  <span className="text-sm font-medium text-[#405A56]">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to={learnMoreUrl}
              onClick={() =>
                trackEvent('CTA_CLICK', {
                  section: 'home-about',
                  target: learnMoreUrl,
                })
              }
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#247D72] transition-colors hover:text-[#33A897] sm:mt-8"
            >
              {learnMoreText}

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
