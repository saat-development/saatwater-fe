import ProductCard from './ProductCard';

import type { Product } from '../../data/mockProducts';
import type { MarketplaceCategory } from './ProductFilter';

interface ProductGridProps {
  products: Product[];
  category: MarketplaceCategory;
  page: number;
}

const categoryLabels: Record<Product['category'], string> = {
  'water-vending': 'Water Vending',
  'home-filter': 'Home Filter',
  'replacement-filter': 'Replacement Filter',
};

export default function ProductGrid({
  products,
  category,
  page,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
        <h3 className="text-lg font-semibold text-[#0f2f6d]">
          No products found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Try selecting another product category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryLabel={categoryLabels[product.category]}
          category={category}
          page={page}
        />
      ))}
    </div>
  );
}
