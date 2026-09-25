import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexContactSections,
  pickSafeInternalPath,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CtaContentJson } from '../../types/content';

export default function ContactCTA() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const ctaSection = indexContactSections(sections).get('contact-cta');

  const translation = pickTranslationStrict(ctaSection, language);

  const contentJson = (translation?.contentJson || {}) as CtaContentJson;

  const title = pickString(translation?.title, t.contactCTA.title);
  const titleHighlight = pickString(contentJson.titleHighlight, '');
  const description = pickString(
    translation?.description,
    t.contactCTA.description
  );

  const buttonText = pickString(translation?.buttonText, t.contactCTA.button);
  const buttonUrl = pickSafeInternalPath(translation?.buttonUrl, '/products');

  const secondaryText = pickString(contentJson.secondaryButtonText, '');
  const secondaryUrl = pickSafeInternalPath(contentJson.secondaryButtonUrl, '');

  return (
    <section className="mx-auto max-w-7xl px-6 pt-14 pb-8 md:px-8 md:pt-16 md:pb-10 lg:px-12 lg:pt-20 lg:pb-12">
      <div className="rounded-2xl bg-gradient-to-r from-[#247D72] to-[#33A897] px-6 py-10 text-center md:rounded-3xl md:px-10 md:py-12 lg:px-20">
        <h2 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
          {title}
          {titleHighlight && (
            <>
              {' '}
              <span className="text-[#DDF3EF]">{titleHighlight}</span>
            </>
          )}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/80 md:text-base md:leading-7">
          {description}
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={buttonUrl}
            onClick={() =>
              trackEvent('CTA_CLICK', {
                section: 'contact-cta',
                target: buttonUrl,
              })
            }
            className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#247D72] transition hover:bg-[#F4FBF9]"
          >
            {buttonText}
          </Link>

          {secondaryText && secondaryUrl && (
            <Link
              to={secondaryUrl}
              onClick={() =>
                trackEvent('CTA_CLICK', {
                  section: 'contact-cta',
                  target: secondaryUrl,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
            >
              {secondaryText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
