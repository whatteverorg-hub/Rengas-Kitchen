import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function Services() {
  return (
    <section id="services" className="border-y border-[#141413]/8 bg-[#EAE4DA]/55 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Our Services"
            title="Curated Interiors, Built to Endure"
            subtitle="Tailored modular kitchens, storage systems, and residential interiors designed for modern Madurai homes."
          />
          <Reveal delay={0.15}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-[#141413]/40 pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#141413] transition-colors hover:border-[#A5864F] hover:text-[#A5864F]"
            >
              Discuss Your Requirements
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col border border-[#141413]/10 bg-[#F8F6F2] transition-colors duration-300 hover:border-[#C6A76E]">
                <div className="relative aspect-[16/11] overflow-hidden bg-[#141413]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#141413]/10 transition-opacity duration-500 group-hover:opacity-0" />
                  <span className="absolute top-4 left-4 bg-[#141413]/75 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-[#F8F6F2] backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#141413] transition-colors group-hover:text-[#A5864F]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6E685F]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#141413]/8 pt-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#6E685F]">
                      Custom Scope
                    </span>
                    <a
                      href="#contact"
                      aria-label={`Enquire about ${service.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#141413] transition-colors hover:text-[#A5864F]"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
