import { Check } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PORTFOLIO_IMAGES } from '../data/siteData';
import { Reveal } from './MotionPrimitives';

export function About() {
  return (
    <section id="about" className="bg-[#F8F6F2] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photography Composition */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative overflow-hidden bg-[#EAE4DA]">
              <img
                src={PORTFOLIO_IMAGES.whiteKitchen}
                alt="White modular kitchen with dark countertops and corner pull-out storage by Rengas Kitchens"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Overlapping Secondary Detail Frame */}
            <div className="mt-6 border border-[#141413]/10 bg-[#F8F6F2] p-2 shadow-lg sm:absolute sm:-right-6 sm:-bottom-10 sm:mt-0 sm:w-64">
              <img
                src={PORTFOLIO_IMAGES.tvUnit}
                alt="Wooden slat wall TV entertainment unit and display cabinet by Rengas Kitchens"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="mt-2 px-1 pb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#6E685F]">
                S S Colony · Madurai
              </p>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal delay={0.1}>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A5864F]">
                About Rengas Kitchens
              </p>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.12] tracking-tight text-[#141413] sm:text-5xl">
                Designing Spaces Around Your Lifestyle
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#6E685F] sm:text-lg">
                At Rengas Kitchens, we believe every home deserves thoughtfully designed spaces.
                From elegant modular kitchens to functional interior solutions, we focus on
                creating designs that balance aesthetics, comfort and everyday practicality.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 border-t border-[#141413]/12 pt-8">
                <ul className="space-y-4">
                  {ABOUT_HIGHLIGHTS.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#C6A76E]/60 bg-[#EAE4DA]/60 text-[#141413]">
                        <Check className="h-3.5 w-3.5 text-[#A5864F]" strokeWidth={2} />
                      </span>
                      <span className="font-serif text-xl text-[#141413] sm:text-2xl">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
