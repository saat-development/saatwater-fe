import { ArrowDown, Filter } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';

import type { Product } from '../../types/product';

interface ProductFiltersProps {
  product: Product;
}

export default function ProductFilters({ product }: ProductFiltersProps) {
  const { t } = useLanguage();
  const productFiltration = t.productFiltration;
  const filters = product.filters ?? [];
  if (filters.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F4FBF9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
            {productFiltration.badge}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl lg:text-4xl">
            {productFiltration.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#607572] sm:text-base">
            {productFiltration.description}
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl items-start gap-10 lg:grid-cols-2">
          {product.filterImage && (
            <div className="rounded-3xl border border-[#D9E8E5] bg-[#DDF3EF] p-5 sm:p-7">
              <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-sm sm:p-7">
                <img
                  src={product.filterImage}
                  alt={`${product.name} filtration stages`}
                  className="mx-auto h-auto max-h-[32rem] w-full object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-[#607572]">
                {product.name} filtration system
              </p>
            </div>
          )}

          <div className="rounded-3xl border border-[#D9E8E5] bg-[#DDF3EF] p-5 sm:p-7">
            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
                  {productFiltration.process}
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#183331] sm:text-2xl">
                  {productFiltration.stepByStep}
                </h3>
              </div>

              <div className="mt-8">
                {filters.map((filter, index) => (
                  <div key={`${filter.name}-${index}`}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#247D72] text-xs font-bold text-white">
                        {String(index + 1).padStart(2, '0')}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <h4 className="font-semibold text-[#183331]">
                            {filter.name}
                          </h4>

                          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#DDF3EF] px-2.5 py-1 text-xs font-medium text-[#247D72]">
                            <Filter size={12} />
                            {filter.type}
                          </span>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-[#607572]">
                          {filter.purpose}
                        </p>
                      </div>
                    </div>

                    {index < filters.length - 1 && (
                      <div className="flex h-10 items-center pl-5">
                        <ArrowDown size={16} className="text-[#5CC7B8]" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl bg-[#F4FBF9] p-4">
                <p className="text-xs leading-5 text-[#607572]">
                  {productFiltration.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
