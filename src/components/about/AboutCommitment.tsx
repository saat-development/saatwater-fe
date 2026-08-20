import aboutCommitment from '../../assets/images/about/about-commitment.png';

const commitments = [
  'Water quality',
  'Reliable solutions',
  'Continuous improvement',
  'Customer focus',
];

export default function AboutCommitment() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:gap-12 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-3xl">
          <img
            src={aboutCommitment}
            alt="SAAT Water commitment"
            className="h-[260px] w-full object-cover md:h-[400px] lg:h-[500px]"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1769E8]">
            Our Commitment
          </p>

          <h2 className="mt-2 text-2xl font-bold leading-tight text-[#0F2F6D] md:mt-3 md:text-3xl lg:text-4xl">
            Committed to better water solutions
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 md:mt-6 md:text-base md:leading-7">
            We are committed to developing reliable water solutions that focus
            on quality, practical use, and customer needs. Through continuous
            improvement and technology, we aim to make every solution better and
            more useful.
          </p>

          <div className="mt-6 grid gap-2.5 md:mt-8 md:grid-cols-2 md:gap-3">
            {commitments.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <span className="text-sm font-semibold text-[#0F2F6D]">
                  ✓ {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
