import { Eye, Target } from 'lucide-react';

export default function MissionVision() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          <div className="rounded-3xl bg-[#0F2F6D] p-7 text-white md:p-9 lg:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Eye className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-blue-200">
              Our Vision
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">
              A Trusted Brand Across Southeast Asia
            </h2>

            <p className="mt-5 text-base leading-7 text-blue-50 md:text-lg md:leading-8">
              To be Southeast Asia’s most trusted brand for smart, sustainable,
              and accessible everyday solutions.
            </p>
          </div>

          <div className="rounded-3xl bg-[#EFF3FF] p-7 md:p-9 lg:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2F6D] text-white">
              <Target className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#1769E8]">
              Our Mission
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-tight text-[#0F2F6D] md:text-3xl">
              Creating Opportunities Through Technology
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 md:text-lg md:leading-8">
              To lower the cost of living and create opportunities for everyone
              through smart technology solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
