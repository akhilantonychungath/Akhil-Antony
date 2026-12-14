import { ArrowRight, Download } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROFILE } from '../data/portfolioData';
import { TimelineColumn } from './TimelineColumn';

interface HomeExperienceSectionProps {
  onResumeClick: () => void;
}

/** Displays Akhil's professional experience timeline on the Hello page with a link to the full Resume. */
export function HomeExperienceSection({
  onResumeClick,
}: HomeExperienceSectionProps) {
  return (
    <section id="home-experience" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary & Resume Actions */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[14px] font-semibold text-[#FF014F] mb-2 tabular-nums">
              Jan 2020 – Present
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#1E2125] dark:text-[#F8FAFC]">
              Professional Experience
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.72] text-[#3C3E41] dark:text-[#D4D4D8]">
              Over six years across UI/UX design, digital web strategy, and full-time React &amp; Next.js frontend engineering—paired with three-plus years of freelance web application delivery.
            </p>

            <div className="mt-7 surface-card rounded-2xl p-6 space-y-3">
              <p className="text-[12px] font-semibold text-[#FF014F]">
                Current Focus
              </p>
              <p className="text-[17px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                Software Engineer · io-market.com
              </p>
              <p className="text-[14px] leading-[1.65] text-[#3C3E41] dark:text-[#D4D4D8]">
                Building modular React.js and Next.js single-page applications, integrating RESTful APIs, and optimizing Core Web Vitals &amp; SEO.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center gap-4 w-full lg:w-auto">
              <button
                type="button"
                onClick={onResumeClick}
                className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-[#FF014F] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>View Full Resume</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={PROFILE.resumePdfUrl}
                download="Akhil_CA_Resume.pdf"
                className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Experience Timeline */}
          <div className="lg:col-span-7">
            <TimelineColumn items={EXPERIENCE_TIMELINE} />
          </div>
        </div>
      </div>
    </section>
  );
}
