import { Link } from 'react-router-dom';
import heroMachine from '../../assets/images/hero-machine.png';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-white/80" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-14 xl:gap-20">
          <div className="text-center md:text-left">
            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-900">
              Smart Water Technology
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-[1.05] text-slate-900 sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
              Smart Water
              <br />
              Solutions for
              <br />
              Everyone
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg md:mx-0">
              Clean, safe drinking water through smart vending machines and
              household filtration systems.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link
                to="/marketplace"
                className="rounded-md bg-blue-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-800"
              >
                Explore Products →
              </Link>

              <Link
                to="/about"
                className="rounded-md border border-blue-900 px-6 py-3 text-sm font-medium text-blue-900 transition hover:bg-blue-50"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-xl sm:max-w-md md:max-w-md lg:max-w-lg xl:max-w-xl">
              <img
                src={heroMachine}
                alt="SAAT Water smart vending machine"
                className="block h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
