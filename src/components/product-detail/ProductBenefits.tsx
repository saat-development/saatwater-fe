import type { Product } from '../../types/product';

import { useLanguage } from '../../contexts/LanguageContext';

interface ProductBenefitsProps {
  product: Product;
}

export default function ProductBenefits({ product }: ProductBenefitsProps) {
  const { t } = useLanguage();
  const benefits = product.benefits ?? [];

  if (benefits.length === 0) {
    return null;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
            {t.productBenefits.badge}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl lg:text-4xl">
            {t.productBenefits.title} {product.name}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base">
            {t.productBenefits.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-md hover:shadow-[#247D72]/10"
            >
              <h3 className="text-base font-semibold leading-6 text-[#183331]">
                {benefit.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#607572]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
