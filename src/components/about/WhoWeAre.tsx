import aboutCompany from '../../assets/images/about/about-company.png';

export default function WhoWeAre() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:gap-12 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="overflow-hidden rounded-3xl">
          <img
            src={aboutCompany}
            alt="About SAAT Water"
            className="h-[280px] w-full object-cover md:h-[400px] lg:h-[500px]"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 md:text-sm md:tracking-[0.2em]">
            Who We Are
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight text-slate-900 md:mt-3 md:text-3xl lg:text-4xl">
            Making Water Solutions Smarter and More Accessible
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 md:mt-6 md:text-base md:leading-7">
            SAAT Water is a water solutions initiative of SAAT R&D Center,
            focused on developing practical and reliable solutions for homes,
            businesses, and communities.
          </p>

          <p className="mt-4 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
            We combine technology, product development, and practical design to
            create solutions that are convenient, dependable, and accessible.
          </p>
        </div>
      </div>
    </section>
  );
}
