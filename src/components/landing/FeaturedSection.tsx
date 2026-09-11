import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockProducts } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';

export default function FeaturedSection() {
  const { t } = useLanguage();

  const featuredProductIds = ['product-001', 'product-008', 'product-006'];

  const featuredProducts = featuredProductIds
    .map((id) => mockProducts.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> =>
      Boolean(product)
    );

  const handleShopNow = () => {
    alert('SaatMenu shopping is coming soon.');
  };

  const categoryLabels = {
    'water-vending': t.relatedProducts.categories.waterVending,
    'home-filter': t.relatedProducts.categories.homeFilter,
    'replacement-filter': t.relatedProducts.categories.replacementFilter,
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-blue-50 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-50 blur-3xl sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-10"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#1769E8] sm:text-sm">
                {t.home.featuredSection.badge}
              </p>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                {t.home.featuredSection.title}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                {t.home.featuredSection.description}
              </p>
            </div>

            <Link
              to="/products"
              className="group mt-7 inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F2F6D] transition-colors hover:text-[#1769E8] sm:mt-8 sm:gap-2 sm:text-base"
            >
              <span className="whitespace-nowrap">
                {t.home.featuredSection.viewAll}
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {featuredProducts.map((product, index) => {
            const content = t.products[product.translationKey];

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div>
                  <Link to={`/products/${product.id}`} className="block">
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100 sm:h-64 md:h-72">
                      <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/60 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                      <img
                        src={product.image}
                        alt={content.name}
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
                      />

                      <span className="absolute left-4 top-4 z-20 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#1769E8] shadow-sm backdrop-blur-sm sm:left-5 sm:top-5">
                        {categoryLabels[product.category]}
                      </span>

                      {product.isNew && (
                        <span className="absolute right-4 top-4 z-20 rounded-full bg-[#1769E8] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm sm:right-5 sm:top-5">
                          {t.home.featuredSection.new}
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="p-5 sm:p-6">
                    <Link to={`/products/${product.id}`} className="block">
                      <h3 className="text-lg font-bold text-[#0F2F6D] transition-colors hover:text-[#1769E8] sm:text-xl">
                        {content.name}
                      </h3>
                    </Link>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                      {content.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 sm:p-6 sm:pt-0">
                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="text-lg font-bold text-[#0F2F6D]">
                      {product.price}
                    </span>

                    <button
                      type="button"
                      onClick={handleShopNow}
                      className="shrink-0 rounded-xl bg-[#0F2F6D] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1769E8] hover:shadow-md sm:px-5"
                    >
                      {t.home.featuredSection.shopNow}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
