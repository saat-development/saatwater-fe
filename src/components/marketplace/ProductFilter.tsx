import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';

/**
 * Opaque tab identifier: 'all', or the current catalog's category key.
 * When Catalog.isFromSaatMenu is true this is a real SaatMenu categoryId;
 * when false it's one of the fixed mock slugs ('water-vending', etc).
 */
export type MarketplaceCategory = string;

export interface CategoryTab {
  key: MarketplaceCategory;
  label: string;
}

interface ProductFilterProps {
  categories: CategoryTab[];
  selectedCategory: MarketplaceCategory;
}

export default function ProductFilter({
  categories,
  selectedCategory,
}: ProductFilterProps) {
  const { t } = useLanguage();

  const tabs: CategoryTab[] = [
    {
      key: 'all',
      label: t.productFilters.all,
    },
    ...categories,
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max gap-2">
        {tabs.map((tab) => {
          const isActive = tab.key === selectedCategory;

          const href =
            tab.key === 'all'
              ? '/products'
              : `/products?category=${encodeURIComponent(tab.key)}`;

          return (
            <Link
              key={tab.key}
              to={href}
              className={[
                'shrink-0 rounded-full border px-4 py-2.5',
                'text-sm font-medium transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-[#33A897]/30',
                isActive
                  ? 'border-[#33A897] bg-[#33A897] text-white'
                  : 'border-[#D9E8E5] bg-white text-[#405A56] hover:border-[#33A897] hover:bg-[#F4FBF9] hover:text-[#247D72]',
              ].join(' ')}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
