import aboutHero from '../../assets/images/about/about-hero.webp';

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-r from-[#EFF0FF] to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-20 lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <span className="inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold uppercase text-blue-700 md:px-4 md:py-2 md:text-sm">
            About SAAT Water
          </span>

          <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 md:mt-5 md:text-5xl lg:text-6xl">
            Smart Water Solutions for Everyone
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 md:mt-6 md:text-base md:leading-7 lg:text-lg lg:leading-8">
            SAAT Water develops practical and reliable water solutions designed
            to make quality water more accessible and convenient for homes,
            businesses, and communities.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl shadow-md">
          <img
            src={aboutHero}
            alt="SAAT Water team at a digital dashboard reviewing technology solutions"
            className="h-[240px] w-full object-cover md:h-[340px] lg:h-[400px]"
          />
        </div>
      </div>
    </section>
  );
}
