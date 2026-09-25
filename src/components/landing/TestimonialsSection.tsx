import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexHomeSections,
  pickString,
  pickTestimonialItems,
  pickTranslationStrict,
} from '../../lib/content';
import type { TestimonialsContentJson } from '../../types/content';

export default function TestimonialsSection() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const testimonialsSection =
    indexHomeSections(sections).get('home-testimonials');

  const translation = pickTranslationStrict(testimonialsSection, language);

  const contentJson = (translation?.contentJson ||
    {}) as TestimonialsContentJson;

  const s = t.home.testimonialsSection;

  const badge = pickString(translation?.subtitle, s.badge);
  const title = pickString(translation?.title, s.title);
  const title2 = pickString(
    contentJson.title2 ?? contentJson.titleHighlight,
    s.title2
  );
  const description = pickString(translation?.description, s.description);
  const fiveStars = pickString(contentJson.fiveStars, s.fiveStars);

  const testimonials = pickTestimonialItems<{
    name: string;
    role: string;
    message: string;
  }>(contentJson.testimonials, s.testimonials);

  return (
    <section className="relative overflow-hidden bg-[#F4FBF9] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#DDF3EF]/70 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-[#DDF3EF]/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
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

            <span className="block text-[#33A897]">{title2}</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
            {description}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-12">
          {testimonials.map((testimonial, index) => {
            const initial =
              testimonial.name.trim().charAt(0).toUpperCase() || '?';

            return (
              <motion.article
                key={testimonial.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex h-full flex-col rounded-2xl border border-[#D9E8E5] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-xl hover:shadow-[#247D72]/10 sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDF3EF]">
                  <Quote className="h-5 w-5 text-[#33A897]" />
                </div>

                <div className="mt-4 flex gap-1" aria-label={fiveStars}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-current text-[#33A897]"
                    />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-6 text-[#607572]">
                  "{testimonial.message}"
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[#D9E8E5] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#247D72] text-sm font-bold text-white">
                    {initial}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#183331]">
                      {testimonial.name}
                    </h3>

                    <p className="mt-0.5 text-xs text-[#607572]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
