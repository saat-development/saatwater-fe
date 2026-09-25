import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import heroMachine from '../../assets/images/hero-machine.png';
import homeDispenser from '../../assets/images/hero-dispenser.png';
import householdFilter from '../../assets/images/hero-filter.png';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexHomeSections,
  pickSafeInternalPath,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import { resolveMediaUrl } from '../../api/publicAxios';
import type { HeroContentJson } from '../../types/content';

export default function HeroSection() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const heroSection = indexHomeSections(sections).get('home-hero');

  const translation = pickTranslationStrict(heroSection, language);

  const contentJson = (translation?.contentJson || {}) as HeroContentJson;

  const primaryMediaUrl = useMediaUrl(heroSection?.primaryMediaId);

  const badge = pickString(translation?.subtitle, t.hero.badge);
  const title = pickString(translation?.title, t.hero.title);
  const description = pickString(translation?.description, t.hero.description);

  const primaryButtonText = pickString(translation?.buttonText, t.hero.explore);
  const primaryButtonUrl = pickSafeInternalPath(
    translation?.buttonUrl,
    '/products'
  );

  const secondaryButtonText = pickString(
    contentJson.secondaryButtonText,
    t.hero.learnMore
  );
  const secondaryButtonUrl = pickSafeInternalPath(
    contentJson.secondaryButtonUrl,
    '/about'
  );

  const [currentImage, setCurrentImage] = useState(0);

  const staticHeroImages = [
    {
      src: heroMachine,
      alt: t.hero.altVendingMachine,
    },
    {
      src: homeDispenser,
      alt: t.hero.altHomeDispenser,
    },
    {
      src: householdFilter,
      alt: t.hero.altHouseholdFilter,
    },
  ];

  const staticHeroStats = [
    { title: t.hero.smart, description: t.hero.technology },
    { title: t.hero.clean, description: t.hero.water },
    { title: t.hero.sustainable, description: t.hero.future },
  ];

  const validCmsStats = Array.isArray(contentJson.stats)
    ? contentJson.stats.filter(
        (stat): stat is { title: string; description: string } =>
          !!stat &&
          typeof stat.title === 'string' &&
          stat.title.trim().length > 0 &&
          typeof stat.description === 'string' &&
          stat.description.trim().length > 0
      )
    : [];

  const heroStats = validCmsStats.length ? validCmsStats : staticHeroStats;

  const validCmsImages = Array.isArray(contentJson.images)
    ? contentJson.images.filter(
        (url): url is string => typeof url === 'string' && url.trim().length > 0
      )
    : [];

  const heroImages = validCmsImages.length
    ? validCmsImages.map((url, index) => ({
        src: resolveMediaUrl(url) ?? url,
        alt: staticHeroImages[index]?.alt ?? title,
      }))
    : primaryMediaUrl
      ? [{ src: primaryMediaUrl, alt: title }]
      : staticHeroImages;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((current) => (current + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const safeIndex = currentImage < heroImages.length ? currentImage : 0;
  const activeImage = heroImages[safeIndex];

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[#F4FBF9]/70" />

      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#DDF3EF]/80 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#DDF3EF]/60 blur-3xl" />

      <div className="pointer-events-none absolute right-[8%] top-[18%] hidden h-3 w-3 rounded-full bg-[#5CC7B8] sm:block" />

      <div className="pointer-events-none absolute right-[20%] top-[32%] hidden h-2 w-2 rounded-full bg-[#33A897] md:block" />

      <div className="pointer-events-none absolute bottom-[20%] right-[12%] hidden h-4 w-4 rounded-full bg-[#DDF3EF] lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:py-14 md:px-8 md:py-16 lg:px-10 lg:py-20">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: 'easeOut',
            }}
            className="relative z-10 text-center md:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.15,
              }}
              className="inline-flex rounded-full border border-[#D9E8E5] bg-[#DDF3EF] px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-[#247D72] sm:text-xs"
            >
              {badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
              }}
              className="mx-auto mt-5 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-[#183331] sm:text-5xl md:mx-0 md:text-5xl lg:text-6xl"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4,
              }}
              className="mx-auto mt-5 max-w-lg text-sm leading-6 text-[#607572] sm:mt-6 sm:text-base sm:leading-7 md:mx-0"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.55,
              }}
              className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row md:justify-start"
            >
              <Link
                to={primaryButtonUrl}
                onClick={() =>
                  trackEvent('CTA_CLICK', {
                    section: 'home-hero',
                    target: primaryButtonUrl,
                  })
                }
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#33A897] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#33A897]/20 transition duration-300 hover:bg-[#247D72]"
              >
                {primaryButtonText}

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to={secondaryButtonUrl}
                onClick={() =>
                  trackEvent('CTA_CLICK', {
                    section: 'home-hero',
                    target: secondaryButtonUrl,
                  })
                }
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#33A897] bg-white px-6 py-3 text-sm font-semibold text-[#247D72] transition duration-300 hover:bg-[#F4FBF9]"
              >
                {secondaryButtonText}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.7,
              }}
              className="mx-auto mt-8 grid max-w-md grid-cols-3 border-t border-[#D9E8E5] pt-6 md:mx-0 md:max-w-lg"
            >
              {heroStats.map((stat, index) => (
                <div
                  key={`${stat.title}-${index}`}
                  className={`px-2 text-center md:text-left ${
                    index === 1 ? 'border-x border-[#D9E8E5]' : ''
                  }`}
                >
                  <p className="text-sm font-bold text-[#183331] sm:text-base">
                    {stat.title}
                  </p>

                  <p className="mt-1 text-[11px] text-[#607572] sm:text-xs">
                    {stat.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: 'easeOut',
            }}
            className="relative flex justify-center md:justify-end"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DDF3EF]/90 blur-3xl sm:h-[320px] sm:w-[320px] md:h-[350px] md:w-[350px] lg:h-[440px] lg:w-[440px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D9E8E5] sm:h-[310px] sm:w-[310px] md:h-[340px] md:w-[340px] lg:h-[430px] lg:w-[430px]" />

            <div className="relative z-10 w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg">
              <AnimatePresence mode="wait">
                <motion.img
                  key={safeIndex}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.04,
                    y: -10,
                  }}
                  transition={{
                    duration: 0.7,
                    ease: 'easeInOut',
                  }}
                  className="relative mx-auto h-auto w-full object-contain drop-shadow-2xl"
                />
              </AnimatePresence>
            </div>

            <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-1">
              {heroImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={t.hero.showSlide.replace(
                    '{index}',
                    String(index + 1)
                  )}
                  aria-current={safeIndex === index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    safeIndex === index
                      ? 'w-7 bg-[#33A897]'
                      : 'w-2 bg-[#D9E8E5] hover:bg-[#5CC7B8]'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#F4FBF9]/70 to-transparent sm:h-16" />
    </section>
  );
}
