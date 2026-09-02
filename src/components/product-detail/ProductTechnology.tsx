import { ArrowDown, Droplets, ShieldCheck, Waves } from 'lucide-react';

import type { Product } from '../../data/mockProducts';

interface ProductTechnologyProps {
  product: Product;
}

export default function ProductTechnology({ product }: ProductTechnologyProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1769E8]">
              Water Purification Technology
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#0F2F6D] sm:text-3xl lg:text-4xl">
              How the purification system works
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              {product.technology}
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1769E8]">
                  <Droplets size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Multi-Stage Filtration
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Multiple filtration stages work together to treat water
                    before it reaches the final dispensing or usage stage.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1769E8]">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Designed for Reliable Treatment
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    The purification process is designed to provide consistent
                    water treatment for everyday use.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F4F9FF] p-5 sm:p-7">
            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#1769E8]">
                Purification Process
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#0F2F6D] sm:text-2xl">
                From source water to purified water
              </h3>

              <div className="mt-7">
                {product.processSteps.map((step, index) => {
                  return (
                    <div key={step.number}>
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F2F6D] text-white">
                          {index === 0 && <Waves size={18} />}

                          {index === 1 && <Droplets size={18} />}

                          {index === 2 && <ShieldCheck size={18} />}

                          {index === 3 && <Droplets size={18} />}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#1769E8]">
                              {step.number}
                            </span>

                            <h4 className="font-semibold text-slate-900">
                              {step.title}
                            </h4>
                          </div>

                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {index < product.processSteps.length - 1 && (
                        <div className="ml-5 flex h-8 items-center">
                          <ArrowDown size={16} className="text-blue-200" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 rounded-xl bg-blue-50 p-4">
                <p className="text-xs leading-5 text-slate-600">
                  The exact purification process and filtration stages vary
                  depending on the product model.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
