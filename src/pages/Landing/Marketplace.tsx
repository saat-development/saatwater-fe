import { Link, useSearchParams } from 'react-router-dom';

const categories = [
  { key: 'all', label: 'All Products' },
  { key: 'water-vending', label: 'Water Vending' },
  { key: 'home-filter', label: 'Home Filter' },
  { key: 'replacement-filter', label: 'Replacement Filter' },
];

const catalog = [
  {
    name: 'SAAT Water Vending',
    category: 'water-vending',
    description:
      'Commercial vending equipment for high-volume distribution points.',
  },
  {
    name: 'Home Filtration System',
    category: 'home-filter',
    description:
      'Compact filtration for households that need clean daily drinking water.',
  },
  {
    name: 'Replacement Filter Pack',
    category: 'replacement-filter',
    description:
      'Compatible replacement cartridges and filter packs for maintenance.',
  },
];

export default function Marketplace() {
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') ?? 'all';

  const visibleProducts =
    selectedCategory === 'all'
      ? catalog
      : catalog.filter((product) => product.category === selectedCategory);

  const activeCategory =
    categories.find((category) => category.key === selectedCategory)?.label ??
    'All Products';

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#003178]">
          Marketplace
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Browse products
        </h1>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Use the footer links to jump straight to a product category. You are
          currently viewing {activeCategory.toLowerCase()}.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <Link
            key={category.key}
            to={
              category.key === 'all'
                ? '/marketplace'
                : `/marketplace?category=${category.key}`
            }
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              category.key === selectedCategory ||
              (category.key === 'all' && selectedCategory === 'all')
                ? 'border-[#003178] bg-[#003178] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#003178] hover:text-[#003178]'
            }`}
          >
            {category.label}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleProducts.map((product) => (
          <article
            key={product.name}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#003178]">
              {
                categories.find((category) => category.key === product.category)
                  ?.label
              }
            </p>
            <h2 className="mt-3 text-xl font-semibold text-slate-900">
              {product.name}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {product.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
