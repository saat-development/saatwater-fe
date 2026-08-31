import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import heroMachine from '../../assets/images/hero-machine.png';
import homeDispenser from '../../assets/images/hero-dispenser.png';
import householdFilter from '../../assets/images/hero-filter.png';

const heroImages = [
  {
    src: heroMachine,
    alt: 'SAAT Water smart vending machine',
  },
  {
    src: homeDispenser,
    alt: 'SAAT Water home dispenser machine',
  },
  {
    src: householdFilter,
    alt: 'SAAT Water household filtration system',
  },
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((current) => (current + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-blue-50/40" />

      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-cyan-100/50 blur-3xl" />

      <div className="pointer-events-none absolute right-[8%] top-[18%] hidden h-3 w-3 rounded-full bg-blue-300 sm:block" />

      <div className="pointer-events-none absolute right-[20%] top-[32%] hidden h-2 w-2 rounded-full bg-cyan-300 md:block" />

      <div className="pointer-events-none absolute bottom-[20%] right-[12%] hidden h-4 w-4 rounded-full bg-blue-200 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:py-14 md:px-8 md:py-16 lg:px-10 lg:py-20">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: 'easeOut',
            }}
            className="relative z-10 text-center md:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.15,
              }}
              className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-blue-900 sm:text-xs"
            >
              Smart & Sustainable Water Solutions
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
              }}
              className="mx-auto mt-5 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl md:mx-0 md:text-5xl lg:text-6xl"
            >
              Saat Water Solutions for Every Household
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4,
              }}
              className="mx-auto mt-5 max-w-lg text-sm leading-6 text-slate-600 sm:mt-6 sm:text-base sm:leading-7 md:mx-0"
            >
              The trusted choice for family health and environmental
              sustainability.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.55,
              }}
              className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row md:justify-start"
            >
              <Link
                to="/marketplace"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1769E8] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:bg-[#0F2F6D]"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#0F2F6D] bg-white px-6 py-3 text-sm font-semibold text-[#0F2F6D] transition duration-300 hover:bg-blue-50"
              >
                Learn More
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.7,
              }}
              className="mx-auto mt-8 grid max-w-md grid-cols-3 border-t border-slate-200 pt-6 md:mx-0 md:max-w-lg"
            >
              <div className="px-2 text-center md:text-left">
                <p className="text-sm font-bold text-slate-900 sm:text-base">
                  Smart
                </p>

                <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                  Technology
                </p>
              </div>

              <div className="border-x border-slate-200 px-2 text-center md:text-left">
                <p className="text-sm font-bold text-slate-900 sm:text-base">
                  Clean
                </p>

                <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                  Water
                </p>
              </div>

              <div className="px-2 text-center md:text-left">
                <p className="text-sm font-bold text-slate-900 sm:text-base">
                  Sustainable
                </p>

                <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                  Future
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: 'easeOut',
            }}
            className="relative flex justify-center md:justify-end"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/80 blur-3xl sm:h-[320px] sm:w-[320px] md:h-[350px] md:w-[350px] lg:h-[440px] lg:w-[440px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100/80 sm:h-[310px] sm:w-[310px] md:h-[340px] md:w-[340px] lg:h-[430px] lg:w-[430px]" />

            <div className="relative z-10 w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={heroImages[currentImage].src}
                  alt={heroImages[currentImage].alt}
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.04,
                    y: -10,
                  }}
                  transition={{
                    duration: 0.7,
                    ease: 'easeInOut',
                  }}
                  className="relative mx-auto h-auto w-full object-contain drop-shadow-2xl"
                />
              </AnimatePresence>
            </div>

            <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-1">
              {heroImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={currentImage === index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentImage === index
                      ? 'w-7 bg-[#1769E8]'
                      : 'w-2 bg-blue-200 hover:bg-blue-300'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-blue-50/40 to-transparent sm:h-16" />
    </section>
  );
}
