import { Droplets, Gauge, Leaf, Settings } from 'lucide-react';
import type { Product } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';

interface ProductBenefitsProps {
  product: Product;
}

const icons = [Droplets, Gauge, Settings, Leaf];

export default function ProductBenefits({ product }: ProductBenefitsProps) {
  const { t } = useLanguage();

  const content = t.products[product.translationKey];
  const benefits = content.benefits ?? [];

  if (benefits.length === 0) {
    return null;
  }

  const gridClassName =
    benefits.length === 3
      ? 'mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
            {t.productBenefits.badge}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl lg:text-4xl">
            {t.productBenefits.title} {content.name}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base">
            {t.productBenefits.description}
          </p>
        </div>

        <div className={`${gridClassName} mt-10`}>
          {benefits.map((benefit, index) => {
            const Icon = icons[index % icons.length];

            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-[#D9E8E5] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-md hover:shadow-[#247D72]/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDF3EF] transition group-hover:bg-[#33A897]">
                  <Icon
                    size={22}
                    strokeWidth={2}
                    className="text-[#33A897] transition group-hover:text-white"
                  />
                </div>

                <h3 className="mt-5 text-base font-semibold leading-6 text-[#183331]">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#607572]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
