import { ArrowDown, Droplets, ShieldCheck, Waves } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';

import type { Product } from '../../types/product';

interface ProductTechnologyProps {
  product: Product;
}

export default function ProductTechnology({ product }: ProductTechnologyProps) {
  const { t } = useLanguage();
  const productTechnology = t.productTechnology;
  const processSteps = product.processSteps ?? [];

  if (!product.technology && processSteps.length === 0) {
    return null;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Technology information */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
              {productTechnology.badge}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl lg:text-4xl">
              {productTechnology.title}
            </h2>

            {product.technology && (
              <p className="mt-5 text-sm leading-7 text-[#607572] sm:text-base">
                {product.technology}
              </p>
            )}

            <div className="mt-8 space-y-5">
              {/* Multi-stage technology */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF3EF] text-[#33A897]">
                  <Droplets size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#183331]">
                    {productTechnology.multiStageTitle}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#607572]">
                    {productTechnology.multiStageDescription}
                  </p>
                </div>
              </div>

              {/* Reliability */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF3EF] text-[#33A897]">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#183331]">
                    {productTechnology.reliableTitle}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#607572]">
                    {productTechnology.reliableDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="rounded-3xl bg-[#F4FBF9] p-5 sm:p-7">
            <div className="rounded-2xl border border-[#D9E8E5] bg-white p-5 shadow-sm sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
                {productTechnology.processBadge}
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#183331] sm:text-2xl">
                {productTechnology.processTitle}
              </h3>

              {processSteps.length > 0 && (
                <div className="mt-7">
                  {processSteps.map((step, index) => (
                    <div key={`${step.number}-${index}`}>
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#247D72] text-white">
                          {index === 0 && <Waves size={18} />}
                          {index === 1 && <Droplets size={18} />}
                          {index === 2 && <ShieldCheck size={18} />}
                          {index === 3 && <Droplets size={18} />}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#33A897]">
                              {step.number}
                            </span>

                            <h4 className="font-semibold text-[#183331]">
                              {step.title}
                            </h4>
                          </div>

                          <p className="mt-1 text-sm leading-6 text-[#607572]">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {index < processSteps.length - 1 && (
                        <div className="ml-5 flex h-8 items-center">
                          <ArrowDown size={16} className="text-[#D9E8E5]" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-7 rounded-xl bg-[#DDF3EF] p-4">
                <p className="text-xs leading-5 text-[#405A56]">
                  {productTechnology.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
