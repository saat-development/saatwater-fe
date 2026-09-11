import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import aboutImage from '../../assets/images/about-water.png';

import { useLanguage } from '../../contexts/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  const highlights = [
    t.home.aboutSection.highlight1,
    t.home.aboutSection.highlight2,
    t.home.aboutSection.highlight3,
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
              <img
                src={aboutImage}
                alt={t.home.aboutSection.imageAlt}
                className="h-[300px] w-full object-cover sm:h-[380px] md:h-[430px] lg:h-[500px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2F6D]/30 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-4 left-4 rounded-xl border border-white/80 bg-white/95 p-4 shadow-xl backdrop-blur-sm sm:bottom-5 sm:left-5 sm:p-5"
            >
              <p className="text-xs font-medium text-slate-500">
                {t.home.aboutSection.brand}
              </p>

              <p className="mt-1 text-sm font-bold text-[#0F2F6D] sm:text-base">
                {t.home.aboutSection.solutionTitle}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="pt-4 md:pt-0"
          >
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F2F6D]">
              {t.home.aboutSection.badge}
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
              {t.home.aboutSection.title}
            </h2>

            <p className="mt-5 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              {t.home.aboutSection.description}
            </p>

            <div className="mt-6 space-y-3">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1769E8]" />
                  </div>

                  <span className="text-sm font-medium text-slate-700">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1769E8] transition-colors hover:text-[#0F2F6D] sm:mt-8"
            >
              {t.home.aboutSection.learnMore}

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
