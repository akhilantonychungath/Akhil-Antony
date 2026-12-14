import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            What Clients Say
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125]">
            Testimonial
          </h2>
        </div>

        {/* Signature InBio 2-Column Testimonial Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Client Attribution Card */}
          <div className="lg:col-span-4 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div
              className="aspect-[4/3] w-full rounded-xl overflow-hidden flex flex-col items-center justify-center relative"
              style={{
                background:
                  'linear-gradient(145deg, #dce2e9 0%, #eef2f6 52%, #e4eaf0 100%)',
              }}
            >
              {/* Subtle Architectural Grid Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 180"
                className="absolute inset-0 w-full h-full opacity-35"
                fill="none"
              >
                <line x1="60" y1="0" x2="60" y2="180" stroke="#94A3B8" strokeWidth="0.75" />
                <line x1="180" y1="0" x2="180" y2="180" stroke="#94A3B8" strokeWidth="0.75" />
                <line x1="0" y1="90" x2="240" y2="90" stroke="#94A3B8" strokeWidth="0.75" />
                <circle cx="120" cy="90" r="46" stroke="#94A3B8" strokeWidth="0.75" />
              </svg>
              <div
                className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-extrabold tracking-tight shadow-md font-[var(--font-display)]"
                style={{ backgroundColor: active.accentTone }}
              >
                {active.initials}
              </div>
              <span className="relative z-10 mt-3 text-[12px] font-semibold text-[#64707D]">
                {active.company}
              </span>
            </div>

            <div className="mt-6">
              <p className="text-[12px] font-semibold text-[#FF014F]">
                {active.company}
              </p>
              <h3 className="mt-1 text-[22px] font-bold text-[#1E2125]">
                {active.name}
              </h3>
              <p className="mt-0.5 text-[14px] text-[#64707D]">{active.role}</p>
            </div>
          </div>

          {/* Right Controls + Quote Card */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            {/* Top Row: Quote Glyph + Prev/Next Buttons */}
            <div className="flex items-center justify-between">
              <Quote
                aria-hidden="true"
                className="w-12 h-12 text-[#C8D1DC]"
                strokeWidth={1.4}
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="surface-btn w-12 h-12 rounded-lg flex items-center justify-center text-[#1E2125] cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="surface-btn w-12 h-12 rounded-lg flex items-center justify-center text-[#1E2125] cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quote Card */}
            <div className="surface-card rounded-2xl p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#DCE1E7]">
                <div>
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1E2125]">
                    {active.projectTitle}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#64707D] tabular-nums">
                    {active.engagementPeriod}
                  </p>
                </div>

                {/* Rating Display */}
                <div
                  className="surface-card rounded-lg px-3.5 py-2 flex items-center gap-1.5 shrink-0"
                  aria-label={`Rated ${active.rating} out of 5 stars`}
                >
                  <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-hidden="true">
                    {Array.from({ length: active.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[12px] font-bold text-[#1E2125] tabular-nums ml-1">
                    {active.rating}.0
                  </span>
                </div>
              </div>

              <blockquote className="mt-6 text-[16px] leading-[1.78] text-[#3C3E41]">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
            </div>
          </div>
        </div>

        {/* Slide Indicator Controls */}
        <div className="mt-9 flex items-center justify-center gap-2.5">
          {TESTIMONIALS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial from ${item.name}`}
                aria-current={isCurrent ? 'true' : undefined}
                className="p-2 cursor-pointer flex items-center justify-center"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? 'w-7 bg-[#FF014F]'
                      : 'w-2.5 bg-[#C8D1DC] hover:bg-[#9BA8B7]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
