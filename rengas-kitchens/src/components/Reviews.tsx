import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from '../data/siteData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function Reviews() {
  return (
    <section id="reviews" className="border-t border-[#141413]/8 bg-[#EAE4DA]/45 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Client Testimonials"
            title="Trusted by Homeowners Across Madurai"
            subtitle="Real feedback from families who partnered with Rengas Kitchens for their modular kitchens and interiors."
          />

          {/* Google Rating Badge */}
          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-5 border border-[#141413]/12 bg-[#F8F6F2] px-6 py-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl font-medium text-[#141413]">
                    {BUSINESS_INFO.googleRating}
                  </span>
                  <span className="text-sm text-[#6E685F]">/ 5</span>
                </div>
                <div className="mt-1 flex items-center gap-1" aria-label="4.8 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#C6A76E] text-[#C6A76E]"
                    />
                  ))}
                </div>
              </div>
              <div className="h-10 w-px bg-[#141413]/12" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]">
                  Google Rating
                </p>
                <p className="mt-0.5 text-xs text-[#6E685F]">
                  Based on {BUSINESS_INFO.googleReviewCount} reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <Reveal key={review.id} delay={index * 0.08}>
              <article className="flex h-full flex-col justify-between border border-[#141413]/10 bg-[#F8F6F2] p-8 sm:p-10">
                <div>
                  <Quote className="h-7 w-7 text-[#C6A76E]" strokeWidth={1.25} />
                  <p className="mt-6 font-serif text-xl leading-relaxed text-[#141413] sm:text-2xl">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#141413]/10 pt-5">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-[#C6A76E] text-[#C6A76E]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E685F]">
                    {review.source}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-[#141413] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#141413] transition-all duration-300 hover:bg-[#141413] hover:text-[#F8F6F2]"
          >
            View More Google Reviews
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
