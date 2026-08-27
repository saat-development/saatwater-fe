import { Link, useParams } from 'react-router-dom';
import { mockProducts } from '../../data/mockProducts';

export default function ProductDetail() {
  const { id } = useParams();

  const product = mockProducts.find((item) => item.id === id);

  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Product Not Found</h1>

        <p className="mt-3 text-slate-600">
          The product you are looking for does not exist.
        </p>

        <Link
          to="/marketplace"
          className="mt-6 inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white"
        >
          Back to Marketplace
        </Link>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex min-h-[350px] items-center justify-center rounded-2xl bg-slate-50 p-8">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[450px] w-full object-contain"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-6 text-base leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Contact Us
              </Link>

              <Link
                to="/marketplace"
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Back to Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
