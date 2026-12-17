import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronDown, Phone } from 'lucide-react';
import { BUSINESS_INFO, PORTFOLIO_IMAGES } from '../data/siteData';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#141413] pt-28 pb-24 sm:items-center sm:pb-20"
    >
      {/* Background Architectural Photograph with subtle parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY }}
        className="absolute inset-0 z-0"
      >
        <img
          src={PORTFOLIO_IMAGES.islandKitchen}
          alt="Bespoke black and white modular kitchen with a central island crafted by Rengas Kitchens"
          className="h-full w-full object-cover object-center scale-105"
        />
        {/* Editorial dark gradient overlay for contrast & depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/92 via-[#141413]/58 to-[#141413]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141413]/80 via-[#141413]/35 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#C6A76E]"
          >
            <span className="h-px w-8 bg-[#C6A76E]" />
            MODULAR KITCHENS &amp; INTERIOR SOLUTIONS | MADURAI
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-5xl font-normal leading-[1.04] tracking-tight text-[#F8F6F2] sm:text-6xl lg:text-[4.6rem]"
          >
            Spaces That Inspire.
            <br />
            Kitchens That Belong.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#EAE4DA]/90 sm:text-lg"
          >
            Thoughtfully designed modular kitchens and interiors, crafted to bring beauty,
            functionality and timeless elegance into your home.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-3 bg-[#C6A76E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#141413] transition-all duration-300 hover:bg-[#F8F6F2]"
            >
              Explore Our Projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-[#F8F6F2]/40 bg-[#141413]/30 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F6F2] backdrop-blur-sm transition-all duration-300 hover:border-[#F8F6F2] hover:bg-[#F8F6F2] hover:text-[#141413]"
            >
              Book a Free Consultation
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call Now ${BUSINESS_INFO.phoneDisplay}`}
              className="group inline-flex items-center justify-center gap-2.5 border border-[#C6A76E]/75 bg-[#141413]/55 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F6F2] backdrop-blur-sm transition-all duration-300 hover:border-[#C6A76E] hover:bg-[#C6A76E] hover:text-[#141413]"
            >
              <Phone className="h-4 w-4 text-[#C6A76E] transition-all duration-300 group-hover:scale-110 group-hover:text-[#141413]" />
              <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#EAE4DA]/75 transition-colors hover:text-[#C6A76E] sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
