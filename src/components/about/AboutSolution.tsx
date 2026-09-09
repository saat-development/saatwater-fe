import { BriefcaseBusiness, Cpu, Handshake } from 'lucide-react';

const solutions = [
  {
    icon: Cpu,
    title: 'Smart Technology',
    description:
      'We combine automation and digital technology to create practical self-service solutions that simplify everyday services.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Business Opportunities',
    description:
      'Our solutions help businesses and local entrepreneurs improve operational efficiency and create new opportunities.',
  },
  {
    icon: Handshake,
    title: 'Partnerships',
    description:
      'We work with partners to make smart, affordable, and sustainable solutions more accessible across different sectors.',
  },
];

export default function AboutSolution() {
  return (
    <section id="our-solutions" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#EFF3FF] px-4 py-2 text-sm font-semibold text-[#0F2F6D]">
            Our Solutions
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#0F2F6D] md:text-4xl lg:text-5xl">
            Technology Designed Around Real-World Needs
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg md:leading-8">
            From self-service systems to digital and payment solutions, SAAT
            focuses on making everyday services more convenient, accessible, and
            efficient.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.title}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:p-7 lg:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF3FF] text-[#1769E8]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-bold leading-7 text-[#0F2F6D]">
                  {solution.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
                  {solution.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
