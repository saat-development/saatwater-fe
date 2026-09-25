import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexContactSections,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';

export default function ContactHero() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const heroSection = indexContactSections(sections).get('contact-hero');

  const translation = pickTranslationStrict(heroSection, language);

  // const contentJson = (translation?.contentJson || {}) as {
  //   titleHighlight?: string;
  // };

  const badge = pickString(translation?.subtitle, t.contactHero.badge);
  const title = pickString(translation?.title, t.contactHero.title);
  // const titleHighlight = pickString(
  //   contentJson.titleHighlight,
  //   t.contactHero.titleHighlight
  // );
  const description = pickString(
    translation?.description,
    t.contactHero.description
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#DDF3EF] via-white to-[#DDF3EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-medium text-[#247D72]">
            {badge}
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#183331] md:text-5xl lg:text-6xl">
            {title}
            {/* <span className="block text-[#33A897]">{titleHighlight}</span> */}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-[#607572] md:text-base md:leading-7 lg:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
