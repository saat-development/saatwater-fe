import { useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import { useAnalytics } from '../../hooks/useAnalytics';
import {
  indexHomeSections,
  pickFaqItems,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { FaqContentJson } from '../../types/content';

export default function FAQSection() {
  const { t, language } = useLanguage();
  const { trackEvent } = useAnalytics();

  const { data: sections } = usePublicContent();

  const faqSection = indexHomeSections(sections).get('home-faq');

  const translation = pickTranslationStrict(faqSection, language);

  const contentJson = (translation?.contentJson || {}) as FaqContentJson;

  const s = t.home.faqSection;

  const badge = pickString(translation?.subtitle, s.badge);
  const title = pickString(translation?.title, `${s.title} ${s.title2}`);
  const description = pickString(translation?.description, s.description);

  const faqs = pickFaqItems<{ question: string; answer: string }>(
    contentJson.faqs,
    s.questions
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#DDF3EF]/60 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#DDF3EF]/40 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6 md:px-8 lg:px-10">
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

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#183331] sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
            {description}
          </p>
        </motion.div>

        <div className="mt-10 space-y-3 sm:mt-12">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#33A897]/40 bg-[#F4FBF9] shadow-sm'
                    : 'border-[#D9E8E5] bg-white hover:border-[#33A897]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span
                    className={`text-sm font-semibold leading-6 sm:text-base ${
                      isOpen ? 'text-[#247D72]' : 'text-[#183331]'
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? 'bg-[#33A897] text-white'
                        : 'bg-[#DDF3EF] text-[#247D72]'
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-4 pb-5 pr-14 sm:px-6 sm:pb-6">
                        <p className="text-sm leading-6 text-[#607572] sm:leading-7">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
        >
          <div className="flex items-center gap-2 text-sm text-[#607572]">
            <MessageCircle className="h-4 w-4 text-[#33A897]" />
            {t.home.faqSection.stillHaveQuestions}
          </div>

          <Link
            to="/contact"
            onClick={() =>
              trackEvent('CTA_CLICK', {
                section: 'home-faq',
                target: '/contact',
              })
            }
            className="text-sm font-semibold text-[#247D72] transition hover:text-[#33A897]"
          >
            {t.home.faqSection.talkToTeam}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
