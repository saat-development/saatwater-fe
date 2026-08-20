import { Link } from 'react-router-dom';
import householdMachine from '../../assets/images/products/household-machine.png';
import waterVending from '../../assets/images/products/water-vending.png';
import boardVending from '../../assets/images/products/board-vending.png';
import householdFilter from '../../assets/images/products/household-filter.png';
import waterDispenser from '../../assets/images/products/water-dispenser.png';
import filterSamsung from '../../assets/images/products/filter-samsung.png';

export const products = [
  {
    id: 1,
    name: 'SAAT Home Pro',
    category: 'home-filter',
    description:
      'Multi-stage RO system with real-time UV sterilization and app connectivity.',
    price: '$299.00',
    image: householdMachine,
  },
  {
    id: 2,
    name: 'Commercial Kiosk S2',
    category: 'water-vending',
    description:
      'High-capacity vending system for malls and offices with integrated digital controls.',
    price: '$599.00',
    image: waterVending,
  },
  {
    id: 3,
    name: 'Industrial Purifier X',
    category: 'water-vending',
    description:
      'Heavy-duty filtration for restaurants and hotels with a 500L/day purification capacity.',
    price: '$499.00',
    image: boardVending,
  },
  {
    id: 4,
    name: 'Compact Flow 3',
    category: 'home-filter',
    description:
      'Space-saving under-sink system with quick-change filter technology for easy maintenance.',
    price: '$299.00',
    image: householdFilter,
  },
  {
    id: 5,
    name: 'Water Dispenser',
    category: 'home-filter',
    description:
      'Enjoy clean, refreshing water anytime with our modern and convenient dispenser.',
    price: '$399.00',
    image: waterDispenser,
  },
  {
    id: 6,
    name: 'Carbon Filter',
    category: 'replacement-filter',
    description:
      'Whole-home water filtration with intelligent AI-driven mineral balancing.',
    price: '$39.00',
    image: filterSamsung,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
              Our Products
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Explore our smart water solutions designed to provide clean, safe,
              and convenient water for everyone.
            </p>
          </div>
          <Link
            to="/marketplace"
            className="hidden shrink-0 whitespace-nowrap text-sm font-semibold text-blue-900 transition hover:text-blue-700 sm:block"
          >
            View All Products →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-50">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-900">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                  {product.description}
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-lg font-bold text-blue-900">
                    {product.price}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled
                      className="flex-1 cursor-not-allowed rounded-md bg-slate-200 px-3 py-2.5 text-center text-xs font-medium text-slate-500"
                    >
                      View Details
                    </button>

                    <button
                      type="button"
                      disabled
                      className="flex-1 cursor-not-allowed rounded-md bg-slate-200 px-3 py-2.5 text-center text-xs font-medium text-slate-500"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/marketplace"
            className="text-sm font-semibold text-blue-900 hover:text-blue-700"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
}
