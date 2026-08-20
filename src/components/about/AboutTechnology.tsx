import aboutTechnology from '../../assets/images/about/about-technology.png';

const technologies = [
  'Water purification technology',
  'Water vending technology',
  'Smart water technology',
  'Technology-driven product development',
];

export default function AboutTechnology() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:gap-12 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1769E8] md:text-sm md:tracking-[0.2em]">
            Technology
          </p>

          <h2 className="mt-2 text-2xl font-bold leading-tight text-[#0F2F6D] md:mt-3 md:text-3xl lg:text-4xl">
            Smart technology for better water solutions
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 md:mt-6 md:text-base md:leading-7">
            We combine technology, product development, and practical design to
            create water solutions that are easier to use, manage, and maintain.
          </p>

          <div className="mt-6 space-y-3 md:mt-8 md:space-y-4">
            {technologies.map((technology) => (
              <div key={technology} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#1769E8]">
                  ✓
                </span>

                <span className="text-sm text-slate-700">{technology}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl">
          <img
            src={aboutTechnology}
            alt="SAAT Water technology"
            className="h-[280px] w-full object-cover md:h-[400px] lg:h-[500px]"
          />
        </div>
      </div>
    </section>
  );
}
