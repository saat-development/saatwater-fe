import { Check } from 'lucide-react';
import type { Product } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';

interface ProductFeaturesProps {
  product: Product;
}

export default function ProductFeatures({ product }: ProductFeaturesProps) {
  const { t } = useLanguage();

  const content = t.products[product.translationKey];
  const features = content.features ?? [];

  if (features.length === 0) {
    return null;
  }

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1769E8]">
              {t.productDetailHero.features}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#0F2F6D] sm:text-3xl lg:text-4xl">
              {t.productFeatures.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {t.productFeatures.description.replace('{product}', content.name)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50">
                  <Check size={14} strokeWidth={3} className="text-[#1769E8]" />
                </div>

                <p className="text-sm leading-6 text-slate-700">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
