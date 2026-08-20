import { Link } from 'react-router-dom';

export default function Cart() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-[#003178]">
          Cart
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Your cart
        </h1>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          This page is now registered, so the header cart button lands on a real
          route.
        </p>

        <Link
          to="/marketplace"
          className="mt-6 inline-flex items-center rounded-full bg-[#003178] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#002455]"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
