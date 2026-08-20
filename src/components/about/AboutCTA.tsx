import { Link } from 'react-router-dom';

export default function AboutCTA() {
  return (
    <section className="px-5 pb-14 md:px-8 md:pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-[#0F2F6D] to-[#1769E8] px-5 py-10 text-center md:rounded-3xl md:px-10 md:py-14 lg:px-16 lg:py-16">
        <h2 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
          Discover SAAT Water
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100 md:mt-4 md:max-w-2xl md:text-base md:leading-7 lg:mt-5">
          Explore our products and learn more about our water solutions.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 md:mt-7 md:flex-row lg:mt-8">
          <Link
            to="/marketplace"
            className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0F2F6D] hover:bg-blue-50"
          >
            Explore Products
          </Link>

          <Link
            to="/contact"
            className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
