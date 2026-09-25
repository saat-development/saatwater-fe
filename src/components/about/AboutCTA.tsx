import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexAboutSections,
  pickSafeInternalPath,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CtaContentJson } from '../../types/content';

export default function AboutCTA() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const ctaSection = indexAboutSections(sections).get('about-cta');

  const translation = pickTranslationStrict(ctaSection, language);

  const contentJson = (translation?.contentJson || {}) as CtaContentJson;

  const title = pickString(translation?.title, t.aboutCTA.title);
  const titleHighlight = pickString(contentJson.titleHighlight, '');
  const description = pickString(
    translation?.description,
    t.aboutCTA.description
  );

  const primaryText = pickString(
    translation?.buttonText,
    t.aboutCTA.exploreSolutions
  );
  const primaryUrl = pickSafeInternalPath(translation?.buttonUrl, '/products');

  const secondaryText = pickString(
    contentJson.secondaryButtonText,
    t.aboutCTA.contactUs
  );
  const secondaryUrl = pickSafeInternalPath(
    contentJson.secondaryButtonUrl,
    '/contact'
  );

  return (
    <section className="px-5 pb-14 md:px-8 md:pb-20 lg:px-10 lg:pb-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#247D72] to-[#33A897] px-5 py-10 text-center md:rounded-3xl md:px-10 md:py-14 lg:px-16 lg:py-16">
        <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
          {title}
          {titleHighlight && (
            <>
              {' '}
              <span className="text-[#DDF3EF]">{titleHighlight}</span>
            </>
          )}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/80 md:mt-4 md:max-w-2xl md:text-base md:leading-7 lg:text-lg lg:leading-8">
          {description}
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 md:mt-7 md:flex-row lg:mt-8">
          <Link
            to={primaryUrl}
            onClick={() =>
              trackEvent('CTA_CLICK', {
                section: 'about-cta',
                target: primaryUrl,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#247D72] transition-colors duration-200 hover:bg-[#F4FBF9] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#247D72]"
          >
            {primaryText}
          </Link>

          <Link
            to={secondaryUrl}
            onClick={() =>
              trackEvent('CTA_CLICK', {
                section: 'about-cta',
                target: secondaryUrl,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
          >
            {secondaryText}
          </Link>
        </div>
      </div>
    </section>
  );
}
