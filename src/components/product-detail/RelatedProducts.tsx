import type { Product } from '@/types/product';

import { useLanguage } from '../../contexts/LanguageContext';
import ProductGrid from '../marketplace/ProductGrid';

interface RelatedProductsProps {
  products: Product[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  const { t } = useLanguage();

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-10 sm:py-12 md:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#247D72] sm:text-sm">
          {t.relatedProducts.badge}
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl">
          {t.relatedProducts.title}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#607572] sm:text-base">
          {t.relatedProducts.description}
        </p>

        <div className="mt-8">
          <ProductGrid products={products} category="all" page={1} />
        </div>
      </div>
    </section>
  );
}
