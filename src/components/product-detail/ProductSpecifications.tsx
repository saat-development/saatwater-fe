import type { ProductSpecification } from '../../data/mockProducts';

import { useLanguage } from '../../contexts/LanguageContext';

interface ProductSpecificationsProps {
  specifications: ProductSpecification[];
  image?: string;
  imageAlt?: string;
  translationKey: keyof typeof import('../../locales/en').default.products;
}

export default function ProductSpecifications({
  specifications,
  image,
  imageAlt,
  translationKey,
}: ProductSpecificationsProps) {
  const { t } = useLanguage();

  const translatedProduct = t.products[translationKey];

  const translatedSpecifications =
    translatedProduct?.specifications ?? specifications;

  if (!translatedSpecifications || translatedSpecifications.length === 0) {
    return null;
  }

  return (
    <section id="specifications" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
            {t.productSpecifications.badge}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl lg:text-4xl">
            {t.productSpecifications.title}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base">
            {t.productSpecifications.description}
          </p>
        </div>

        <div
          className={`mt-10 grid gap-8 lg:items-center ${
            image ? 'lg:grid-cols-2 lg:gap-12' : 'lg:grid-cols-1'
          }`}
        >
          {image && (
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 sm:min-h-[400px] sm:p-8 lg:min-h-[500px]">
              <img
                src={image}
                alt={imageAlt || t.productSpecifications.imageAlt}
                className="h-auto max-h-[500px] w-full object-contain"
              />
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white shadow-sm">
            <div className="border-b border-[#D9E8E5] bg-[#F4FBF9] px-5 py-4 sm:px-6">
              <h3 className="text-base font-bold text-[#183331] sm:text-lg">
                {t.productSpecifications.detailed}
              </h3>
            </div>

            <div>
              {translatedSpecifications.map((specification, index) => (
                <div
                  key={`${specification.label}-${index}`}
                  className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-2 sm:gap-6 sm:px-6 sm:py-5 ${
                    index !== translatedSpecifications.length - 1
                      ? 'border-b border-[#D9E8E5]'
                      : ''
                  }`}
                >
                  <span className="text-sm font-medium text-[#8A9A97]">
                    {specification.label}
                  </span>

                  <span className="text-sm font-semibold text-[#183331] sm:text-right">
                    {specification.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
