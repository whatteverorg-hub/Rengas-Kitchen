import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/siteData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Modular Kitchens',
  'Living Room Interiors',
  'Wardrobes & Storage',
];

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeProject: PortfolioProject | null =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] ?? null : null;

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="projects" className="bg-[#F8F6F2] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Portfolio"
            title="Crafted Spaces. Real Homes."
            subtitle="A glimpse into the spaces we've thoughtfully brought to life."
          />

          {/* Category Filter Tabs */}
          <Reveal delay={0.1}>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`cursor-pointer border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                      isActive
                        ? 'border-[#141413] bg-[#141413] text-[#F8F6F2]'
                        : 'border-[#141413]/15 bg-transparent text-[#6E685F] hover:border-[#141413]/50 hover:text-[#141413]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12"
        >
          {filteredProjects.map((project, index) => {
            // Balanced editorial 12-column rows:
            // Row 1: Landscape (7) + Portrait (5)
            // Row 2: Landscape (6) + Landscape (6)
            // Row 3: Portrait (5) + Landscape (7)
            const allLayoutClasses = [
              'md:col-span-7',
              'md:col-span-5',
              'md:col-span-6',
              'md:col-span-6',
              'md:col-span-5',
              'md:col-span-7',
            ];
            const colSpanClass =
              activeCategory === 'All'
                ? (allLayoutClasses[index] ?? 'md:col-span-6')
                : 'md:col-span-6';

            const isPortrait = project.orientation === 'portrait';
            const aspectClass =
              activeCategory === 'All'
                ? 'aspect-[4/3] md:aspect-auto md:h-[400px] lg:h-[440px]'
                : isPortrait
                  ? 'aspect-[3/4] sm:aspect-[4/5]'
                  : 'aspect-[4/3] sm:aspect-[16/11]';

            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`group flex flex-col border border-[#141413]/10 bg-[#F8F6F2] ${colSpanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View ${project.title} in full screen`}
                  className={`relative w-full cursor-pointer overflow-hidden bg-[#141413] text-left focus:outline-none ${aspectClass}`}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/65 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-[#141413]/80 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F8F6F2] backdrop-blur-sm">
                    {project.category}
                  </span>

                  {/* Expand Icon */}
                  <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center border border-[#F8F6F2]/40 bg-[#141413]/60 text-[#F8F6F2] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#141413]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E685F]">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            onClick={handleClose}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#F8F6F2]/15 bg-[#1F1E1C]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#F8F6F2]/10 px-5 py-3.5 text-[#F8F6F2]">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C6A76E]">
                    {activeProject.category} · {lightboxIndex + 1} / {filteredProjects.length}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close lightbox"
                  className="cursor-pointer border border-[#F8F6F2]/20 p-2 text-[#F8F6F2] transition-colors hover:border-[#C6A76E] hover:text-[#C6A76E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#141413] p-4 sm:p-6">
                <img
                  src={activeProject.image}
                  alt={activeProject.alt}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />

                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[#F8F6F2]/25 bg-[#141413]/75 p-2.5 text-[#F8F6F2] transition-colors hover:border-[#C6A76E] hover:text-[#C6A76E] sm:left-5"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[#F8F6F2]/25 bg-[#141413]/75 p-2.5 text-[#F8F6F2] transition-colors hover:border-[#C6A76E] hover:text-[#C6A76E] sm:right-5"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption */}
              <div className="border-t border-[#F8F6F2]/10 px-5 py-4 text-sm text-[#D6CFC3]">
                {activeProject.description}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
