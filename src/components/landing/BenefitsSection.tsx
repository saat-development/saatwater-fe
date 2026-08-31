import { Droplets, Leaf, ShieldCheck, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    icon: Droplets,
    title: 'Clean & Safe',
    description:
      'Reliable water purification solutions designed to provide clean and safe drinking water.',
  },
  {
    icon: Smartphone,
    title: 'Smart Technology',
    description:
      'Modern technology makes water solutions convenient, efficient, and easy to use.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Solutions',
    description:
      'Quality-focused systems designed for dependable performance and everyday use.',
  },
  {
    icon: Leaf,
    title: 'Sustainable',
    description:
      'Helping reduce single-use plastic and supporting a more sustainable future.',
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F2F6D]">
            Why SAAT Water
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            Water solutions designed for a better life
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            We combine technology, quality, and sustainability to make clean
            water more accessible for everyone.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1769E8] transition-colors duration-300 group-hover:bg-[#1769E8] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-slate-600">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
