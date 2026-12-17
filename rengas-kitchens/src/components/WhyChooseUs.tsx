import { Compass, Layers, Ruler, ShieldCheck, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const PILLAR_ICONS = [Compass, Ruler, Sparkles, ShieldCheck, Layers];

export function WhyChooseUs() {
  return (
    <section className="bg-[#141413] py-24 text-[#F8F6F2] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Why Choose Rengas Kitchens"
              title="Crafted with Clarity, Precision & Care"
              subtitle="We pair thoughtful space planning with clean, enduring finishes so your kitchen and living spaces feel effortless every day."
              light
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#F8F6F2]/12 border-y border-[#F8F6F2]/12">
              {WHY_CHOOSE_US.map((item, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                return (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <div className="group flex items-start gap-6 py-7 transition-colors">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C6A76E]/35 bg-[#1F1E1C] text-[#C6A76E] transition-colors duration-300 group-hover:border-[#C6A76E] group-hover:bg-[#C6A76E] group-hover:text-[#141413]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-normal text-[#F8F6F2]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#D6CFC3]/80 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
