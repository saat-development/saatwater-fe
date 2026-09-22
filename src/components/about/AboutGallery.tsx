import waterVending3People from '../../assets/images/product-details/water-vending-3.2.webp';

import gallery1 from '../../assets/images/about/gallery-1.webp';
import gallery2 from '../../assets/images/about/gallery-2.webp';
import gallery3 from '../../assets/images/about/gallery-3.webp';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickString,
  pickStringArray,
  pickTranslationStrict,
} from '../../lib/content';
import { resolveMediaUrl } from '../../api/publicAxios';
import type { AboutGalleryContentJson } from '../../types/content';

export default function AboutGallery() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const gallerySection = indexAboutSections(sections).get('ABOUT_GALLERY');

  const translation = pickTranslationStrict(gallerySection, language);

  const contentJson = (translation?.contentJson ||
    {}) as AboutGalleryContentJson;

  const badge = pickString(translation?.subtitle, t.aboutGallery.badge);
  const title = pickString(translation?.title, t.aboutGallery.title);
  const description = pickString(
    translation?.description,
    t.aboutGallery.description
  );

  const staticSrcs = [waterVending3People, gallery1, gallery2, gallery3];

  const cmsImages = pickStringArray(contentJson.images, []).map(
    (url) => resolveMediaUrl(url) ?? url
  );

  // static: ABOUT_GALLERY's admin editor stores plain image URLs (not
  // mediaId references), with no caption/alt/title field per image — so
  // alt/title/description below always come from translations, only the
  // src can come from the CMS.
  const galleryImages = {
    mainProduct: {
      src: cmsImages[0] ?? staticSrcs[0],
      alt: t.aboutGallery.mainProduct.alt,
      title: t.aboutGallery.mainProduct.title,
      description: t.aboutGallery.mainProduct.description,
    },

    team: {
      src: cmsImages[1] ?? staticSrcs[1],
      alt: t.aboutGallery.team.alt,
      title: t.aboutGallery.team.title,
      description: t.aboutGallery.team.description,
    },

    research: {
      src: cmsImages[2] ?? staticSrcs[2],
      alt: t.aboutGallery.research.alt,
      title: t.aboutGallery.research.title,
      description: t.aboutGallery.research.description,
    },

    productUse: {
      src: cmsImages[3] ?? staticSrcs[3],
      alt: t.aboutGallery.productUse.alt,
      title: t.aboutGallery.productUse.title,
      description: t.aboutGallery.productUse.description,
    },
  };

  return (
    <section className="bg-slate-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#DDF3EF] px-4 py-2 text-sm font-semibold text-[#247D72]">
            {badge}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#183331] md:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-4 text-base leading-7 text-[#607572] md:text-lg md:leading-8">
            {description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-12 lg:grid-cols-10 lg:grid-rows-2 lg:gap-5">
          <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="relative h-[380px] overflow-hidden md:h-[420px] lg:h-full lg:min-h-[540px]">
              <img
                src={galleryImages.mainProduct.src}
                alt={galleryImages.mainProduct.alt}
                className="block h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 lg:p-7">
              <p className="text-xl font-bold text-white md:text-2xl">
                {galleryImages.mainProduct.title}
              </p>

              <p className="mt-1 text-sm leading-6 text-white/90 md:text-base">
                {galleryImages.mainProduct.description}
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-slate-50 shadow-sm transition-shadow duration-500 hover:shadow-xl lg:col-span-7 lg:col-start-4 lg:row-span-1 lg:row-start-1">
            <div className="relative h-[280px] overflow-hidden md:h-[420px] lg:h-[260px]">
              <img
                src={galleryImages.team.src}
                alt={galleryImages.team.alt}
                className="block h-full w-full object-cover object-[center_60%] brightness-105 transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <p className="text-lg font-bold text-white md:text-xl">
                {galleryImages.team.title}
              </p>

              <p className="mt-1 text-sm leading-6 text-white/90">
                {galleryImages.team.description}
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-slate-50 shadow-sm transition-shadow duration-500 hover:shadow-xl lg:col-span-4 lg:col-start-4 lg:row-span-1 lg:row-start-2">
            <div className="relative mt-2 h-[260px] overflow-hidden md:h-[280px] lg:h-[250px]">
              <img
                src={galleryImages.research.src}
                alt={galleryImages.research.alt}
                className="block h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <p className="text-base font-bold text-white md:text-lg">
                {galleryImages.research.title}
              </p>

              <p className="mt-1 text-sm leading-6 text-white/90">
                {galleryImages.research.description}
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-slate-50 shadow-sm transition-shadow duration-500 hover:shadow-xl lg:col-span-3 lg:col-start-8 lg:row-span-1 lg:row-start-2">
            <div className="relative mt-2 h-[260px] overflow-hidden md:h-[280px] lg:h-[250px]">
              <img
                src={galleryImages.productUse.src}
                alt={galleryImages.productUse.alt}
                className="block h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <p className="text-base font-bold text-white md:text-lg">
                {galleryImages.productUse.title}
              </p>

              <p className="mt-1 text-sm leading-6 text-white/90">
                {galleryImages.productUse.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
