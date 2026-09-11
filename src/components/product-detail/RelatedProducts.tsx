import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Product } from '../../data/mockProducts';
import type { MarketplaceCategory } from '../marketplace/ProductFilter';
import { useLanguage } from '../../contexts/LanguageContext';

interface RelatedProductsProps {
  products: Product[];
}

interface MarketplaceLocationState {
  category?: MarketplaceCategory;
  page?: number;
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  const location = useLocation();
  const { t } = useLanguage();

  const locationState = location.state as MarketplaceLocationState | null;

  const category = locationState?.category ?? 'all';
  const page = locationState?.page ?? 1;

  const categoryLabels: Record<Product['category'], string> = {
    'water-vending': t.relatedProducts.categories.waterVending,
    'home-filter': t.relatedProducts.categories.homeFilter,
    'replacement-filter': t.relatedProducts.categories.replacementFilter,
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1769E8]">
            {t.relatedProducts.badge}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#0F2F6D] sm:text-3xl">
            {t.relatedProducts.title}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            {t.relatedProducts.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const content = t.products[product.translationKey];

            return (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  to={`/products/${product.id}`}
                  state={{
                    category,
                    page,
                  }}
                  className="flex flex-1 flex-col"
                  aria-label={t.relatedProducts.viewDetails.replace(
                    '{product}',
                    content.name
                  )}
                >
                  <div className="relative flex h-72 w-full items-center justify-center overflow-hidden bg-slate-50 p-4 sm:h-80">
                    {product.isNew && (
                      <span className="absolute left-4 top-4 z-10 rounded-full bg-[#1769e8] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                        {t.relatedProducts.new}
                      </span>
                    )}

                    <img
                      src={product.image}
                      alt={content.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#003178]">
                      {categoryLabels[product.category]}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold text-slate-900 transition-colors group-hover:text-[#1769e8]">
                      {content.name}
                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                      {content.description}
                    </p>
                  </div>
                </Link>

                <div className="flex items-center justify-between gap-4 p-5 pt-0 md:p-6 md:pt-0">
                  <span className="text-lg font-bold text-[#003178]">
                    {product.price}
                  </span>

                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-[#003178]/50 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    {t.relatedProducts.shopNow}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
