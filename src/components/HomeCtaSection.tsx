import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HomeCtaSectionProps {
  onContactClick: () => void;
  onServicesClick: () => void;
}

/** Displays the closing call-to-action banner on the Hello page. */
export function HomeCtaSection({
  onContactClick,
  onServicesClick,
}: HomeCtaSectionProps) {
  return (
    <section id="home-cta" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="surface-card rounded-2xl p-8 sm:p-11 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
              Let&apos;s Collaborate
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#1E2125] dark:text-[#F8FAFC]">
              Ready to build your next website or React web app?
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.72] text-[#3C3E41] dark:text-[#D4D4D8]">
              {PROFILE.availability} Tell me about your timeline and goals, and we&apos;ll map out a clean design and frontend build together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center gap-4 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onContactClick}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#FF014F] text-white text-[14px] font-semibold shadow-[0_8px_20px_rgba(255,1,79,0.22)] hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              <span>Start a Project</span>
            </button>
            <button
              type="button"
              onClick={onServicesClick}
              className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Browse All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
