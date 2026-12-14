import { ArrowLeft, Layers, Mail } from 'lucide-react';

interface NotFoundSectionProps {
  onHomeClick: () => void;
  onServicesClick: () => void;
  onContactClick: () => void;
}

/** Displays a branded 404 error page when a visitor navigates to an unknown route or hash. */
export function NotFoundSection({
  onHomeClick,
  onServicesClick,
  onContactClick,
}: NotFoundSectionProps) {
  return (
    <section
      id="not-found"
      className="section-divider py-20 lg:py-28 flex items-center"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-2xl mx-auto surface-card rounded-2xl p-8 sm:p-12 lg:p-14 text-center">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-3">
            Error 404
          </p>

          <div
            aria-hidden="true"
            className="font-[var(--font-display)] font-extrabold text-[clamp(4.25rem,11vw,7.5rem)] leading-none tracking-[-0.04em] text-[#1E2125] dark:text-[#F8FAFC]"
          >
            4<span className="text-[#FF014F]">0</span>4
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
            Page Not Found
          </h1>

          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.72] text-[#3C3E41] dark:text-[#D4D4D8] max-w-lg mx-auto">
            The page or link you tried to visit doesn&apos;t exist or may have been moved. Return to the Hello! page or jump to services or contact below.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:justify-center gap-4 w-full lg:w-auto">
            <button
              type="button"
              onClick={onHomeClick}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#FF014F] text-white text-[14px] font-semibold shadow-[0_8px_20px_rgba(255,1,79,0.22)] hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Hello!</span>
            </button>

            <button
              type="button"
              onClick={onServicesClick}
              className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Layers className="w-4 h-4" />
              <span>Explore Services</span>
            </button>

            <button
              type="button"
              onClick={onContactClick}
              className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
