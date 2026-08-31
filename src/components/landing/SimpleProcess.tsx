import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Droplets, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    number: '01',
    icon: Droplets,
    title: 'Choose Your Solution',
    description:
      'Select the water solution that best fits your home, business, or community needs.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Get Clean Water',
    description:
      'Our smart water technology helps deliver clean, safe, and reliable drinking water.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Enjoy & Save',
    description:
      'Get convenient access to quality water while supporting a more sustainable future.',
  },
];

export default function SimpleProcess() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-50 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F2F6D]">
            How It Works
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Simple Solutions.
            <span className="block text-[#1769E8]">Better Water.</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            From choosing the right solution to enjoying clean water, SAAT Water
            makes the process simple and convenient.
          </p>
        </motion.div>

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-12 hidden h-px bg-blue-100 lg:block" />

          <div className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                  }}
                  className="relative text-center"
                >
                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-blue-100 bg-white shadow-lg shadow-blue-900/5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                      <Icon className="h-7 w-7 text-[#1769E8]" />
                    </div>
                  </div>

                  <span className="absolute left-1/2 top-0 z-20 flex h-7 min-w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F2F6D] px-2 text-[10px] font-bold text-white">
                    {step.number}
                  </span>

                  <div className="mx-auto mt-5 max-w-sm">
                    <h3 className="text-lg font-bold text-[#0F2F6D] sm:text-xl">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="mx-auto mt-7 h-8 w-px bg-blue-100 md:hidden" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <Link
            to="/about#our-solutions"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1769E8] transition-colors hover:text-[#0F2F6D]"
          >
            Discover Our Solutions
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
