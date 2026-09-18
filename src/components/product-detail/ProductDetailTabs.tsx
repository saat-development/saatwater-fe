import { useState } from 'react';

import { useLanguage } from '../../contexts/LanguageContext';
import type { Product } from '../../types/product';

interface ProductDetailTabsProps {
  product: Product;
  description?: string;
}

type Tab = 'description' | 'specifications';

export default function ProductDetailTabs({
  product,
  description,
}: ProductDetailTabsProps) {
  const { t } = useLanguage();
  const specifications = product.specifications ?? [];
  const hasSpecifications = specifications.length > 0;

  const [activeTab, setActiveTab] = useState<Tab>('description');

  if (!description && !hasSpecifications) {
    return null;
  }

  return (
    <div className="mt-12 rounded-2xl border border-[#D9E8E5] bg-white shadow-sm">
      <div className="flex gap-6 border-b border-[#D9E8E5] px-5 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveTab('description')}
          aria-pressed={activeTab === 'description'}
          className={`border-b-2 py-4 text-sm font-semibold transition ${
            activeTab === 'description'
              ? 'border-[#247D72] text-[#247D72]'
              : 'border-transparent text-[#8A9A97] hover:text-[#405A56]'
          }`}
        >
          {t.productDetailHero.descriptionTab}
        </button>

        {hasSpecifications && (
          <button
            type="button"
            onClick={() => setActiveTab('specifications')}
            aria-pressed={activeTab === 'specifications'}
            className={`border-b-2 py-4 text-sm font-semibold transition ${
              activeTab === 'specifications'
                ? 'border-[#247D72] text-[#247D72]'
                : 'border-transparent text-[#8A9A97] hover:text-[#405A56]'
            }`}
          >
            {t.productDetailHero.specificationsTab}
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 lg:p-8">
        {activeTab === 'description' && (
          <div>
            <h3 className="text-lg font-bold text-[#183331]">
              {t.productDetailHero.productDescription}
            </h3>

            {description && (
              <p className="mt-4 text-sm leading-7 text-[#607572] sm:text-base">
                {description}
              </p>
            )}
          </div>
        )}

        {activeTab === 'specifications' && hasSpecifications && (
          <div
            className={
              product.specificationImage
                ? 'grid gap-8 lg:grid-cols-2 lg:items-center'
                : ''
            }
          >
            {product.specificationImage && (
              <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] p-6">
                <img
                  src={product.specificationImage}
                  alt={t.productSpecifications.imageAlt}
                  className="h-auto max-h-[320px] w-full object-contain"
                />
              </div>
            )}

            <div className="overflow-hidden rounded-xl border border-[#D9E8E5]">
              {specifications.map((specification, index) => (
                <div
                  key={`${specification.label}-${index}`}
                  className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-2 sm:gap-6 ${
                    index !== specifications.length - 1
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
        )}
      </div>
    </div>
  );
}
