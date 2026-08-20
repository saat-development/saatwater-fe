import { useState } from 'react';

const faqs = [
  {
    question: 'What water solutions does SAAT Water provide?',
    answer:
      'SAAT Water provides smart water solutions designed for homes, businesses, and communities, including water vending machines, filtration systems, and replacement filters.',
  },
  {
    question: 'How do I choose the right water solution?',
    answer:
      'You can explore our products and compare their features to find a solution that fits your water needs, usage, and environment.',
  },
  {
    question: 'How can I purchase a SAAT Water products?',
    answer:
      'Browse our products, select the solution you need, and click Buy Now to continue to the checkout process through our ordering platform.',
  },
  {
    question: 'Are SAAT Water solutions suitable for businesses?',
    answer:
      'SAAT Water offers solutions designed for different environments, including business and commercial needs. Explore our products and solutions to find an option that fits your requirements.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleFAQ = (index: number) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            Find answers to common questions about SAAT Water products,
            solutions, and ordering.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between px-4 py-4 text-left transition hover:bg-slate-50 sm:px-5"
                  >
                    <span className="pr-4 text-sm font-medium text-slate-900">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-lg text-blue-900 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-slate-100 px-4 py-4 sm:px-5"
                  >
                    <p className="text-sm leading-6 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
