import {
  ArrowRight,
  Briefcase,
  Check,
  GraduationCap,
  Layers,
  Layout,
  Palette,
  ShoppingBag,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
  onNavigatePage?: (page: 'works' | 'students' | 'contact') => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass = 'w-7 h-7 text-[#FF014F]';
  switch (icon) {
    case 'graduationCap':
      return <GraduationCap className={iconClass} strokeWidth={1.7} />;
    case 'briefcase':
      return <Briefcase className={iconClass} strokeWidth={1.7} />;
    case 'layout':
      return <Layout className={iconClass} strokeWidth={1.7} />;
    case 'palette':
      return <Palette className={iconClass} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.7} />;
    case 'shoppingBag':
      return <ShoppingBag className={iconClass} strokeWidth={1.7} />;
  }
}

export function ServicesSection({
  onSelectService,
  onNavigatePage,
}: ServicesSectionProps) {
  return (
    <section id="services" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
              Services
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125]">
              What I Build &amp; Design
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3C3E41]">
              From final-year student builds and custom portfolios to scalable commercial web applications, web page designing, and Shopify e-commerce stores.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('Custom Project Consultation')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#FF014F] text-white text-[14px] font-semibold hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end min-h-[44px]"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group surface-card-hover rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-13 h-13 rounded-xl surface-inset flex items-center justify-center mb-6">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h2 className="text-[21px] font-bold text-[#1E2125] group-hover:text-[#FF014F] transition-colors duration-150">
                  {service.title}
                </h2>

                <p className="mt-3 text-[15px] leading-[1.68] text-[#3C3E41]">
                  {service.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-[#DCE1E7] space-y-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#3C3E41]"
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
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#FF014F] hover:text-[#D90042] transition-colors duration-150 cursor-pointer"
                >
                  <span>Inquire about this</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                {service.relatedPage && service.relatedLabel && onNavigatePage && (
                  <button
                    type="button"
                    onClick={() => onNavigatePage(service.relatedPage!)}
                    className="text-[13px] font-medium text-[#64707D] hover:text-[#1E2125] transition-colors cursor-pointer"
                  >
                    {service.relatedLabel}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Consultation Strip */}
        <div className="mt-14 surface-card rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[22px] sm:text-[24px] font-bold text-[#1E2125]">
              Have a specific project or store idea in mind?
            </h2>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#3C3E41]">
              Share your timeline, goals, or academic guidelines and I&apos;ll help you plan the right UI design, frontend stack, or Shopify setup.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectService('New Service Inquiry')}
            className="surface-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-[14px] font-semibold text-[#FF014F] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>Let&apos;s Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
