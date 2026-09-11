import { Link } from 'react-router-dom';

import type { ProductCategory } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';

export type MarketplaceCategory = 'all' | ProductCategory;

interface ProductFilterProps {
  selectedCategory: MarketplaceCategory;
}

export default function ProductFilter({
  selectedCategory,
}: ProductFilterProps) {
  const { t } = useLanguage();

  const categories: {
    key: MarketplaceCategory;
    label: string;
  }[] = [
    {
      key: 'all',
      label: t.productFilters.all,
    },
    {
      key: 'water-vending',
      label: t.productFilters.waterVending,
    },
    {
      key: 'home-filter',
      label: t.productFilters.homeFilter,
    },
    {
      key: 'replacement-filter',
      label: t.productFilters.replacementFilter,
    },
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max gap-2">
        {categories.map((category) => {
          const isActive = category.key === selectedCategory;

          const href =
            category.key === 'all'
              ? '/products'
              : `/products?category=${category.key}`;

          return (
            <Link
              key={category.key}
              to={href}
              className={[
                'shrink-0 rounded-full border px-4 py-2.5',
                'text-sm font-medium transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-[#003178]/20',
                isActive
                  ? 'border-[#003178] bg-[#003178] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#003178] hover:text-[#003178]',
              ].join(' ')}
            >
              {category.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
