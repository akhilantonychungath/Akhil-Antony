import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { ServiceIcon } from './ServiceIcon';

interface HomeServicesSectionProps {
  onServicesClick: () => void;
  onSelectService: (serviceTitle: string) => void;
}

const FEATURED_SERVICE_IDS = [
  'commercial-projects',
  'web-page-designing',
  'web-apps',
] as const;

/** Displays a 3-service preview on the Hello page with direct links to the Services page. */
export function HomeServicesSection({
  onServicesClick,
  onSelectService,
}: HomeServicesSectionProps) {
  const featuredServices = FEATURED_SERVICE_IDS.map((id) =>
    SERVICES.find((service) => service.id === id),
  ).filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <section id="home-services" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
              How I Can Help<span className="text-[#FF014F]">!</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
              From bespoke web page designs to scalable React &amp; Next.js applications and complete commercial builds.
            </p>
          </div>

          <button
            type="button"
            onClick={onServicesClick}
            className="surface-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[14px] font-semibold text-[#FF014F] cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end min-h-[44px]"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-8">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group surface-card-hover rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-13 h-13 rounded-xl bg-white/90 dark:bg-[#191924] dark:border dark:border-[#FF014F]/25 shadow-[3px_3px_10px_#d1d9e6,-3px_-3px_10px_#ffffff] dark:shadow-[0_4px_14px_rgba(0,0,0,0.45)] flex items-center justify-center mb-6">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h3 className="text-[21px] font-bold text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors duration-150">
                  {service.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                  {service.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 space-y-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#3C3E41] dark:text-[#D4D4D8]"
                    >
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#FF014F] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onServicesClick}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#FF014F] hover:text-[#D90042] transition-colors duration-150 cursor-pointer"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="text-[13px] font-medium text-[#64707D] dark:text-[#A1A1AA] hover:text-[#1E2125] dark:hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  Request Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
