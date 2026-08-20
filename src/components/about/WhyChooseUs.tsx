const reasons = [
  {
    title: 'Quality',
    description:
      'We focus on dependable products designed to meet everyday water needs.',
  },
  {
    title: 'Technology',
    description:
      'We use technology to make water solutions smarter and more convenient.',
  },
  {
    title: 'Reliability',
    description:
      'We develop solutions designed for consistent and practical everyday use.',
  },
  {
    title: 'Innovation',
    description:
      'We continuously improve our products and solutions through development and technology.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1769E8] md:text-sm md:tracking-[0.2em]">
            Why SAAT Water
          </p>

          <h2 className="mt-2 text-2xl font-bold leading-tight text-[#0F2F6D] md:mt-3 md:text-3xl lg:text-4xl">
            Why choose SAAT Water?
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-slate-200 p-5 text-center transition hover:-translate-y-1 hover:shadow-lg md:p-6"
            >
              <h3 className="text-sm font-bold text-[#0F2F6D] md:text-base">
                {reason.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
