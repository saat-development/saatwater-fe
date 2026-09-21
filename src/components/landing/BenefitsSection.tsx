import { Droplets, Leaf, ShieldCheck, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexHomeSections,
  pickCardItems,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { CardsContentJson } from '../../types/content';

const icons = [Droplets, Smartphone, ShieldCheck, Leaf];

export default function BenefitsSection() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const benefitsSection = indexHomeSections(sections).get('home-benefits');

  const translation = pickTranslationStrict(benefitsSection, language);

  const contentJson = (translation?.contentJson || {}) as CardsContentJson;

  const s = t.home.benefitsSection;

  const badge = pickString(translation?.subtitle, s.badge);
  const title = pickString(translation?.title, s.title);
  const description = pickString(translation?.description, s.description);

  const staticBenefits = [
    s.cleanSafe,
    s.smartTechnology,
    s.reliableSolutions,
    s.sustainable,
  ];

  const benefits = pickCardItems<{ title: string; description: string }>(
    contentJson.items,
    staticBenefits
  ).map((item, index) => ({
    ...item,
    icon: icons[index % icons.length],
  }));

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
          <span className="inline-flex rounded-full border border-[#D9E8E5] bg-[#DDF3EF] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#247D72]">
            {badge}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#183331] sm:text-4xl lg:text-[42px]">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
            {description}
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
                className="group rounded-2xl border border-[#D9E8E5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-xl hover:shadow-[#247D72]/10 sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDF3EF] text-[#33A897] transition-colors duration-300 group-hover:bg-[#33A897] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#183331]">
                  {benefit.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-[#607572]">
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
