import waterVending3People from '../../assets/images/product-details/water-vending-3.2.webp';

import gallery1 from '../../assets/images/about/gallery-1.webp';
import gallery2 from '../../assets/images/about/gallery-2.webp';
import gallery3 from '../../assets/images/about/gallery-3.webp';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickGalleryImages,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import { resolveMediaUrl } from '../../api/publicAxios';
import type { AboutGalleryContentJson } from '../../types/content';

export default function AboutGallery() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const gallerySection = indexAboutSections(sections).get('about-gallery');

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

  const cmsImages = pickGalleryImages(contentJson.images).map((item) => {
    if (!item) {
      return undefined;
    }

    return { ...item, image: resolveMediaUrl(item.image) ?? item.image };
  });

  const galleryImages = {
    mainProduct: {
      src: cmsImages[0]?.image ?? staticSrcs[0],
      alt: pickString(cmsImages[0]?.alt, t.aboutGallery.mainProduct.alt),
      title: pickString(cmsImages[0]?.title, t.aboutGallery.mainProduct.title),
      description: pickString(
        cmsImages[0]?.description,
        t.aboutGallery.mainProduct.description
      ),
    },

    team: {
      src: cmsImages[1]?.image ?? staticSrcs[1],
      alt: pickString(cmsImages[1]?.alt, t.aboutGallery.team.alt),
      title: pickString(cmsImages[1]?.title, t.aboutGallery.team.title),
      description: pickString(
        cmsImages[1]?.description,
        t.aboutGallery.team.description
      ),
    },

    research: {
      src: cmsImages[2]?.image ?? staticSrcs[2],
      alt: pickString(cmsImages[2]?.alt, t.aboutGallery.research.alt),
      title: pickString(cmsImages[2]?.title, t.aboutGallery.research.title),
      description: pickString(
        cmsImages[2]?.description,
        t.aboutGallery.research.description
      ),
    },

    productUse: {
      src: cmsImages[3]?.image ?? staticSrcs[3],
      alt: pickString(cmsImages[3]?.alt, t.aboutGallery.productUse.alt),
      title: pickString(cmsImages[3]?.title, t.aboutGallery.productUse.title),
      description: pickString(
        cmsImages[3]?.description,
        t.aboutGallery.productUse.description
      ),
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
                onError={(event) => {
                  const img = event.currentTarget;

                  if (img.src !== staticSrcs[0]) {
                    img.src = staticSrcs[0];
                  }
                }}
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
                onError={(event) => {
                  const img = event.currentTarget;

                  if (img.src !== staticSrcs[1]) {
                    img.src = staticSrcs[1];
                  }
                }}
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
                onError={(event) => {
                  const img = event.currentTarget;

                  if (img.src !== staticSrcs[2]) {
                    img.src = staticSrcs[2];
                  }
                }}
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
                onError={(event) => {
                  const img = event.currentTarget;

                  if (img.src !== staticSrcs[3]) {
                    img.src = staticSrcs[3];
                  }
                }}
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
