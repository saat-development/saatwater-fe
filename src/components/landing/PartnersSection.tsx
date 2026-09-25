import { motion } from 'framer-motion';

import logo1 from '../../assets/images/partners/logo-saat-support-1.webp';
import logo2 from '../../assets/images/partners/logo-saat-support-2.webp';
import strategic1 from '../../assets/images/partners/logo-saat-strategic-1.webp';
import strategic2 from '../../assets/images/partners/logo-saat-strategic-2.webp';

import { resolveMediaUrl } from '../../api/publicAxios';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  indexHomeSections,
  pickPartnerItems,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { PartnersContentJson } from '../../types/content';

const supportedByLogos = [logo1, logo2];
const strategicPartnerLogos = [strategic1, strategic2];

export default function PartnersSection({
  /**
   * When set, tries this About-page section (e.g. 'about-partner') first,
   * so a page-specific CMS row can override Home's shared partners content.
   * Falls back to 'home-partners' when that section hasn't been published,
   * so every page shows the same content/UI until an editor opts in.
   */
  aboutSectionKey,
}: {
  aboutSectionKey?: string;
} = {}) {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const overrideSection = aboutSectionKey
    ? indexAboutSections(sections).get(aboutSectionKey)
    : undefined;

  const overrideHasActiveLanguage = overrideSection?.translations?.some(
    (translation) => translation && translation.language === language
  );

  const partnersSection = overrideHasActiveLanguage
    ? overrideSection
    : indexHomeSections(sections).get('home-partners');

  const translation = pickTranslationStrict(partnersSection, language);

  const contentJson = (translation?.contentJson || {}) as PartnersContentJson;

  const s = t.home.partnersSection;

  const badge = pickString(translation?.subtitle, s.badge);
  const title = pickString(translation?.title, s.title);
  const title2 = pickString(
    contentJson.title2 ?? contentJson.titleHighlight,
    s.title2
  );
  const description = pickString(translation?.description, s.description);

  const supportedByLabel = pickString(
    contentJson.supportedByLabel,
    s.supportedBy
  );
  const strategicPartnersLabel = pickString(
    contentJson.strategicPartnersLabel,
    s.strategicPartners
  );
  const closing = pickString(contentJson.closingText, s.closing);

  const staticSupportedBy = [
    { name: s.maffShort, description: s.maff },
    { name: 'NTTI', description: s.ntti },
  ];

  const staticStrategicPartners = [
    { name: 'MFP', description: s.mfp },
    { name: 'ASIA', description: s.asia },
  ];

  const supportedBy = pickPartnerItems<{
    name: string;
    description: string;
    logoUrl?: string;
  }>(contentJson.supportedBy, staticSupportedBy).map((partner, index) => {
    const fallbackLogo = supportedByLogos[index % supportedByLogos.length];

    return {
      ...partner,
      fallbackLogo,
      logo:
        resolveMediaUrl(
          typeof partner.logoUrl === 'string' && partner.logoUrl.trim().length
            ? partner.logoUrl
            : undefined
        ) ?? fallbackLogo,
    };
  });

  const strategicPartners = pickPartnerItems<{
    name: string;
    description: string;
    logoUrl?: string;
  }>(contentJson.strategicPartners, staticStrategicPartners).map(
    (partner, index) => {
      const fallbackLogo =
        strategicPartnerLogos[index % strategicPartnerLogos.length];

      return {
        ...partner,
        fallbackLogo,
        logo:
          resolveMediaUrl(
            typeof partner.logoUrl === 'string' && partner.logoUrl.trim().length
              ? partner.logoUrl
              : undefined
          ) ?? fallbackLogo,
      };
    }
  );

  return (
    <section className="relative overflow-hidden bg-[#F4FBF9] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#DDF3EF]/70 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#DDF3EF]/50 blur-3xl sm:h-96 sm:w-96" />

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

        <div className="mx-auto mt-12 max-w-4xl space-y-12 sm:mt-14 sm:space-y-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-7 flex items-center justify-center gap-3 sm:mb-8">
              <div className="h-px w-10 bg-[#D9E8E5] sm:w-16" />

              <h3 className="text-xs font-bold uppercase tracking-widest text-[#247D72] sm:text-sm">
                {supportedByLabel}
              </h3>

              <div className="h-px w-10 bg-[#D9E8E5] sm:w-16" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {supportedBy.map((partner) => (
                <div
                  key={partner.name}
                  className="group flex flex-col items-center justify-between rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#33A897] hover:shadow-lg hover:shadow-[#247D72]/10 sm:p-8"
                >
                  <div className="flex h-36 w-full items-center justify-center sm:h-40">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        const img = event.currentTarget;

                        if (img.src !== partner.fallbackLogo) {
                          img.src = partner.fallbackLogo;
                        }
                      }}
                      className="max-h-28 max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-32 sm:max-w-[210px]"
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <h4 className="text-xl font-bold tracking-tight text-[#183331] sm:text-2xl">
                      {partner.name}
                    </h4>

                    <p className="mt-1 text-xs text-[#607572] sm:text-sm">
                      {partner.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mb-7 flex items-center justify-center gap-3 sm:mb-8">
              <div className="h-px w-10 bg-[#D9E8E5] sm:w-16" />

              <h3 className="text-xs font-bold uppercase tracking-widest text-[#247D72] sm:text-sm">
                {strategicPartnersLabel}
              </h3>

              <div className="h-px w-10 bg-[#D9E8E5] sm:w-16" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {strategicPartners.map((partner) => (
                <div
                  key={partner.name}
                  className="group flex flex-col items-center justify-between rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#33A897] hover:shadow-lg hover:shadow-[#247D72]/10 sm:p-8"
                >
                  <div className="flex h-36 w-full items-center justify-center sm:h-40">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        const img = event.currentTarget;

                        if (img.src !== partner.fallbackLogo) {
                          img.src = partner.fallbackLogo;
                        }
                      }}
                      className="max-h-28 max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-32 sm:max-w-[210px]"
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <h4 className="text-xl font-bold tracking-tight text-[#183331] sm:text-2xl">
                      {partner.name}
                    </h4>

                    <p className="mt-1 text-xs text-[#607572] sm:text-sm">
                      {partner.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-12 max-w-xl text-center text-xs leading-5 text-[#607572] sm:mt-16 sm:text-sm sm:leading-6"
        >
          {closing}
        </motion.p>
      </div>
    </section>
  );
}
