import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="bg-slate-100 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b3b82] to-[#1769e8] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="absolute right-8 top-1/2 hidden h-40 w-40 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 sm:block lg:right-16 lg:h-48 lg:w-48">
            <div className="flex h-full items-center justify-center">
              <svg
                xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-12 w-12 text-white lg\:h-16 lg\:w-16"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3s-5.5 5.5-5.5 10.2A5.5 5.5 0 0 0 12 18.7a5.5 5.5 0 0 0 5.5-5.5C17.5 8.5 12 3 12 3Z"
                />
                <path strokeLinecap="round" d="M9.5 14.5a3 3 0 0 0 2.5 1.5" />
              </svg>
            </div>
          </div>

          <div className="relative z-10 max-w-lg sm:max-w-[55%] lg:max-w-lg">
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Find the Right Water <br /> Solution for you
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-blue-100">
              Discover smart water solutions tailored for your home and
              businesses. Join the purity revolution today.
            </p>

            <div className="mt-7">
              <Link
                to="/marketplace"
                className="inline-flex items-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#0f2f6d] shadow-sm transition hover:bg-blue-50"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
