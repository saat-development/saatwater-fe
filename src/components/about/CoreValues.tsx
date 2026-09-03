import {
  Accessibility,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

const values = [
  {
    letter: 'S',
    title: 'Smart Innovation',
    description:
      'We use technology and automation to make our solutions smarter, faster, simpler, and more efficient.',
    icon: Lightbulb,
  },
  {
    letter: 'A',
    title: 'Accessibility',
    description:
      'We provide affordable and practical products and services accessible to everyone.',
    icon: Accessibility,
  },
  {
    letter: 'A',
    title: 'Advancement & Empowerment',
    description:
      'We create opportunities through entrepreneurship, franchises, and partnerships to help people build sustainable income and businesses.',
    icon: TrendingUp,
  },
  {
    letter: 'T',
    title: 'Trust, Transparency & Sustainability',
    description:
      'We operate transparently and responsibly while reducing plastic, energy use, and operating costs for a sustainable future.',
    icon: ShieldCheck,
  },
];

export default function CoreValues() {
  return (
    <section className="bg-[#F7F9FF] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0F2F6D] shadow-sm">
            Our Core Values
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0F2F6D] md:text-4xl lg:text-5xl">
            The Values Behind SAAT
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
            Our core values guide how we innovate, serve our customers, create
            opportunities, and build a more sustainable future.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-7">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={`${value.letter}-${value.title}`}
                className="group rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:p-7 lg:p-8"
              >
                <div className="flex items-start gap-4 md:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0F2F6D] text-xl font-bold text-white transition-colors duration-300 group-hover:bg-[#1769E8] md:h-16 md:w-16 md:text-2xl">
                    {value.letter}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-2">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#1769E8]" />

                      <h3 className="text-lg font-bold leading-6 text-[#0F2F6D] md:text-xl">
                        {value.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
                      {value.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
