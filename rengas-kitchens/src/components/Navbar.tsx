import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#141413]/10 bg-[#F8F6F2]/95 py-3.5 text-[#141413] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#141413]/75 via-[#141413]/35 to-transparent py-5 text-[#F8F6F2]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#home"
          className="group flex flex-col focus:outline-none"
          aria-label="Rengas Kitchens Home"
        >
          <span className="font-serif text-xl font-medium tracking-[0.22em] uppercase sm:text-2xl">
            RENGAS KITCHENS
          </span>
          <span
            className={`text-[9px] tracking-[0.32em] uppercase transition-colors ${
              scrolled ? 'text-[#6E685F]' : 'text-[#EAE4DA]/80'
            }`}
          >
            Madurai
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#C6A76E] after:transition-all after:duration-300 hover:after:w-full ${
                scrolled
                  ? 'text-[#1C1B19]/85 hover:text-[#141413]'
                  : 'text-[#F8F6F2]/90 hover:text-[#FFFFFF]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call Now ${BUSINESS_INFO.phoneDisplay}`}
            className={`group ml-1 inline-flex items-center gap-2 whitespace-nowrap border px-4 py-2.5 text-xs font-semibold tracking-[0.14em] transition-all duration-300 ${
              scrolled
                ? 'border-[#141413]/25 bg-transparent text-[#141413] hover:border-[#C6A76E] hover:bg-[#EAE4DA]/70'
                : 'border-[#F8F6F2]/35 bg-[#141413]/35 text-[#F8F6F2] backdrop-blur-sm hover:border-[#C6A76E] hover:text-[#C6A76E]'
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-[#C6A76E] transition-transform duration-300 group-hover:scale-110" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className={`whitespace-nowrap border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
              scrolled
                ? 'border-[#141413] bg-[#141413] text-[#F8F6F2] hover:bg-[#C6A76E] hover:border-[#C6A76E] hover:text-[#141413]'
                : 'border-[#C6A76E] bg-[#C6A76E] text-[#141413] hover:bg-[#F8F6F2] hover:border-[#F8F6F2]'
            }`}
          >
            Get a Consultation
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-2 lg:hidden focus:outline-none"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-between bg-[#141413] px-6 py-10 text-[#F8F6F2] lg:hidden"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.3 }}
                  className="border-b border-[#F8F6F2]/10 pb-4 font-serif text-3xl tracking-wide text-[#F8F6F2] transition-colors hover:text-[#C6A76E]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3 pt-6">
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={handleNavClick}
                className="flex w-full items-center justify-center gap-2.5 border border-[#C6A76E]/70 bg-[#1F1E1C] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F6F2] transition-colors hover:border-[#C6A76E]"
              >
                <Phone className="h-4 w-4 text-[#C6A76E]" />
                <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="block w-full bg-[#C6A76E] py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#141413]"
              >
                Get a Consultation
              </a>
              <p className="text-center text-xs tracking-wider text-[#D6CFC3]/70">
                85L, North Gate, S S Colony, Madurai
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
