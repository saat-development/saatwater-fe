import { motion } from 'framer-motion';
import { Droplets, Leaf, Recycle } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';

export default function ImpactSection() {
  const { t } = useLanguage();

  const impactStats = [
    {
      value: '100%',
      label: t.home.impactSection.positiveImpact,
      description: t.home.impactSection.positiveImpactDescription,
      icon: Leaf,
    },
    {
      value: '3,000+',
      label: t.home.impactSection.waterKiosks,
      description: t.home.impactSection.waterKiosksDescription,
      icon: Droplets,
    },
    {
      value: '50% – 70%',
      label: t.home.impactSection.costSavings,
      description: t.home.impactSection.costSavingsDescription,
      icon: Recycle,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#123F82] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-blue-300/25 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-300/15 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-200/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-50">
            {t.home.impactSection.badge}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.home.impactSection.title}

            <span className="block text-blue-200">
              {t.home.impactSection.title2}
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-blue-50/80 sm:text-base sm:leading-7">
            {t.home.impactSection.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-8 max-w-3xl text-center sm:mt-10"
        >
          <p className="text-sm leading-6 text-blue-50/80 sm:text-base sm:leading-7">
            {t.home.impactSection.coverage}

            <span className="font-semibold text-white">
              {' '}
              {t.home.impactSection.kiosks}{' '}
            </span>

            {t.home.impactSection.provinces && (
              <>{t.home.impactSection.provinces}</>
            )}

            <span className="font-semibold text-white">
              {' '}
              {t.home.impactSection.provinces}{' '}
            </span>

            {t.home.impactSection.country}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-white/15 bg-white/[0.12] p-5 text-center shadow-lg shadow-blue-950/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.17] sm:p-6 lg:p-7"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6 text-cyan-100" />
                </div>

                <p className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>

                <h3 className="mx-auto mt-2 max-w-xs text-sm font-semibold leading-5 text-blue-50 sm:text-base">
                  {stat.label}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-xs leading-5 text-blue-50/70 sm:text-sm sm:leading-6">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-10 max-w-3xl text-center sm:mt-12"
        >
          <p className="text-sm leading-6 text-blue-50/80 sm:text-base sm:leading-7">
            {t.home.impactSection.closing}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
