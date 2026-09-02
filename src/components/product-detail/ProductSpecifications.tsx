import type { ProductSpecification } from '../../data/mockProducts';

interface ProductSpecificationsProps {
  specifications: ProductSpecification[];
  image?: string;
  imageAlt?: string;
}

export default function ProductSpecifications({
  specifications,
  image,
  imageAlt = 'Product technical specifications',
}: ProductSpecificationsProps) {
  if (!specifications || specifications.length === 0) {
    return null;
  }

  return (
    <section id="specifications" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1769E8]">
            Specifications
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#0F2F6D] sm:text-3xl lg:text-4xl">
            Technical Specifications
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
            Key specifications and technical details of the product.
          </p>
        </div>

        <div
          className={`mt-10 grid gap-8 lg:items-center ${
            image ? 'lg:grid-cols-2 lg:gap-12' : 'lg:grid-cols-1'
          }`}
        >
          {image && (
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-[#F4F9FF] p-6 sm:min-h-[400px] sm:p-8 lg:min-h-[500px]">
              <img
                src={image}
                alt={imageAlt}
                className="h-auto max-h-[500px] w-full object-contain"
              />
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
              <h3 className="text-base font-bold text-[#0F2F6D] sm:text-lg">
                Detailed Specifications
              </h3>
            </div>

            <div>
              {specifications.map((specification, index) => (
                <div
                  key={`${specification.label}-${index}`}
                  className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-2 sm:gap-6 sm:px-6 sm:py-5 ${
                    index !== specifications.length - 1
                      ? 'border-b border-slate-100'
                      : ''
                  }`}
                >
                  <span className="text-sm font-medium text-slate-500">
                    {specification.label}
                  </span>

                  <span className="text-sm font-semibold text-slate-900 sm:text-right">
                    {specification.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
