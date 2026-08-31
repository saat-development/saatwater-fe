import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sokha Chan',
    role: 'Home Customer',
    message:
      'The water solution is convenient and easy to use. It has made getting clean drinking water much easier for our family.',
  },
  {
    name: 'Dara Lim',
    role: 'Business Owner',
    message:
      'SAAT Water provides a practical solution for our business. The system is reliable and the water quality is excellent.',
  },
  {
    name: 'Sopheak Kim',
    role: 'Community Partner',
    message:
      'We appreciate the focus on affordable and sustainable access to clean water. The solution has been valuable for our community.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-cyan-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F2F6D]">
            Customer Testimonials
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Trusted by People
            <span className="block text-[#1769E8]">Who Use Our Solutions</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Hear from customers and partners who experience the difference SAAT
            Water solutions can make.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-12">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                <Quote className="h-5 w-5 text-[#1769E8]" />
              </div>

              <div className="mt-4 flex gap-1" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-current text-[#1769E8]"
                  />
                ))}
              </div>

              <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">
                “{testimonial.message}”
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F2F6D] text-sm font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {testimonial.name}
                  </h3>

                  <p className="mt-0.5 text-xs text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
