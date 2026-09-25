import { useQuery } from '@tanstack/react-query';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { fetchPublicMedia } from '../../api/publicMedia';
import {
  indexAboutSections,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';

import aboutHero from '../../assets/images/about/about-hero.webp';

export default function AboutHero() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const heroSection = indexAboutSections(sections).get('about-hero');

  const translation = pickTranslationStrict(heroSection, language);

  const image = useMediaUrl(heroSection?.primaryMediaId);

  // Media Library alt text for the hero image — separate from useMediaUrl
  // (shared with Home's HeroSection) since only About wires this up.
  const mediaId = heroSection?.primaryMediaId;
  const { data: media } = useQuery({
    queryKey: ['public-media', mediaId],
    queryFn: () => fetchPublicMedia(mediaId as string),
    enabled: Boolean(mediaId),
    staleTime: 60_000,
  });

  const badge = pickString(translation?.subtitle, t.aboutHero.badge);
  const title = pickString(translation?.title, t.aboutHero.title);
  const description = pickString(
    translation?.description,
    t.aboutHero.description
  );
  const imageAlt = pickString(media?.altText, t.aboutHero.imageAlt);

  return (
    <section className="bg-[#F4FBF9]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-20 lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <span className="inline-flex rounded-full bg-[#DDF3EF] px-3 py-1.5 text-xs font-semibold uppercase text-[#247D72] md:px-4 md:py-2 md:text-sm">
            {badge}
          </span>

          <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#183331] md:mt-5 md:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#607572] md:mt-6 md:text-base md:leading-7 lg:text-lg lg:leading-8">
            {description}
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#D9E8E5] bg-white shadow-md">
          <img
            src={image ?? aboutHero}
            alt={imageAlt}
            className="h-[240px] w-full object-cover md:h-[340px] lg:h-[400px]"
          />
        </div>
      </div>
    </section>
  );
}
