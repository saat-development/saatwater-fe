import ProductCard from './ProductCard';

import type { Product } from '@/types/product';
import type { MarketplaceCategory } from './ProductFilter';
import { useLanguage } from '../../contexts/LanguageContext';

interface ProductGridProps {
  products: Product[];
  category: MarketplaceCategory;
  page: number;
}

export default function ProductGrid({
  products,
  category,
  page,
}: ProductGridProps) {
  const { t } = useLanguage();

  /** Only the fixed mock slugs get a translated label; real SaatMenu category names are shown as-is. */
  const mockCategoryLabels: Record<string, string> = {
    'water-vending': t.productFilters.waterVending,
    'home-filter': t.productFilters.homeFilter,
    'replacement-filter': t.productFilters.replacementFilter,
  };

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D9E8E5] bg-[#F4FBF9] px-6 py-16 text-center">
        <h3 className="text-lg font-semibold text-[#183331]">
          {t.productFilters.noProducts}
        </h3>

        <p className="mt-2 text-sm text-[#607572]">
          {t.productFilters.noProductsDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const categoryLabel =
          mockCategoryLabels[product.categoryName] ?? product.categoryName;

        return (
          <ProductCard
            key={product.id}
            product={product}
            categoryLabel={categoryLabel}
            category={category}
            page={page}
          />
        );
      })}
    </div>
  );
}
