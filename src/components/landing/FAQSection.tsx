import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: 'What water solutions does SAAT Water provide?',
    answer:
      'SAAT Water provides smart water solutions including water vending machines, household water purification systems, dispensers, and replacement filters for homes, businesses, and communities.',
  },
  {
    question: 'Are SAAT Water solutions suitable for homes?',
    answer:
      'Yes. We provide compact and convenient water purification and dispensing solutions designed for household use, alongside solutions for businesses and larger facilities.',
  },
  {
    question: 'How do I choose the right water solution?',
    answer:
      'The right solution depends on your water needs, location, usage, and capacity requirements. You can explore our products or contact our team for guidance.',
  },
  {
    question: 'Where can I get SAAT Water products?',
    answer:
      'You can explore our available products through the SAAT Water marketplace. For specific product availability or business solutions, please contact our team.',
  },
  {
    question: 'How can I contact SAAT Water?',
    answer:
      'You can contact our team through the Contact page. We are happy to answer questions about products, water solutions, partnerships, and other inquiries.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-50 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F2F6D]">
            FAQ
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Frequently Asked
            <span className="block text-[#1769E8]">Questions</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Find quick answers about our products, water solutions, and how SAAT
            Water can help.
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
                    ? 'border-blue-100 bg-blue-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-blue-100'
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
                      isOpen ? 'text-[#0F2F6D]' : 'text-slate-900'
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? 'bg-[#1769E8] text-white'
                        : 'bg-slate-100 text-slate-600'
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
                        <p className="text-sm leading-6 text-slate-600 sm:leading-7">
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
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MessageCircle className="h-4 w-4 text-[#1769E8]" />
            Still have questions?
          </div>

          <Link
            to="/contact"
            className="text-sm font-semibold text-[#1769E8] transition hover:text-[#0F2F6D]"
          >
            Talk to our team →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
