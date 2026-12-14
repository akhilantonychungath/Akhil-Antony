import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/portfolioData';

interface ValuePackagesSectionProps {
  onSelectPackage: (packageSubject: string) => void;
  embedded?: boolean;
}

type CurrencyCode = 'INR' | 'USD';

/** Displays transparent project packages with a highlighted Best Value tier and INR/USD switcher. */
export function ValuePackagesSection({
  onSelectPackage,
  embedded = false,
}: ValuePackagesSectionProps) {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const content = (
    <div className={embedded ? '' : 'w-full px-5 sm:px-8 lg:px-12 xl:px-16'}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            Packages &amp; Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
            Transparent Plans Built for Value
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
            Choose a starting scope that fits your timeline—every tier includes responsive design, clean production code, and direct communication.
          </p>
        </div>

        {/* Interactive Currency Toggle */}
        <div
          role="group"
          aria-label="Select pricing currency"
          className="surface-card rounded-xl p-1 inline-flex items-center gap-1 self-start lg:self-end shrink-0"
        >
          <button
            type="button"
            aria-pressed={currency === 'INR'}
            onClick={() => setCurrency('INR')}
            className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
              currency === 'INR'
                ? 'bg-[#FF014F] text-white shadow-[0_4px_12px_rgba(255,1,79,0.28)]'
                : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:text-[#FF014F]'
            }`}
          >
            INR (₹)
          </button>
          <button
            type="button"
            aria-pressed={currency === 'USD'}
            onClick={() => setCurrency('USD')}
            className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
              currency === 'USD'
                ? 'bg-[#FF014F] text-white shadow-[0_4px_12px_rgba(255,1,79,0.28)]'
                : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:text-[#FF014F]'
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 xl:gap-8 items-stretch">
        {SERVICE_PACKAGES.map((pkg) => {
          const isBestValue = Boolean(pkg.isBestValue);
          const displayPrice = currency === 'INR' ? pkg.priceInr : pkg.priceUsd;

          return (
            <article
              key={pkg.id}
              className={`rounded-2xl flex flex-col justify-between overflow-hidden transition-transform duration-200 ${
                isBestValue
                  ? 'surface-card ring-2 ring-[#FF014F] lg:-translate-y-2 shadow-[0_18px_40px_rgba(255,1,79,0.16)] dark:shadow-[0_18px_44px_rgba(255,1,79,0.24)]'
                  : 'surface-card-hover'
              }`}
            >
              <div>
                {isBestValue && (
                  <div className="bg-[#FF014F] text-white px-7 py-2.5 flex items-center justify-between gap-2 text-[12px] font-bold tracking-[0.06em]">
                    <span>BEST VALUE</span>
                    <span className="font-medium text-white/90">Most Chosen</span>
                  </div>
                )}

                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-2 text-[12px] font-semibold">
                    <span className="text-[#FF014F]">{pkg.tagline}</span>
                  </div>

                  <h3 className="mt-2.5 text-[22px] font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                    {pkg.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="text-[12px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                      Starting from
                    </span>
                    <span className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                      {displayPrice}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[12.5px] font-medium text-[#64707D] dark:text-[#A1A1AA] tabular-nums">
                    Typical delivery · {pkg.timeline}
                  </p>

                  <p className="mt-4 text-[14.5px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 space-y-3">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#3C3E41] dark:text-[#D4D4D8]"
                      >
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 text-[#FF014F] shrink-0 mt-0.5"
                          strokeWidth={2.2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-7 sm:pb-8 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPackage(
                      `Package Inquiry: ${pkg.name}${isBestValue ? ' (Best Value)' : ''} — ${displayPrice}`,
                    )
                  }
                  className={`w-full py-3.5 px-6 rounded-lg text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[44px] ${
                    isBestValue
                      ? 'bg-[#FF014F] hover:bg-[#D90042] text-white shadow-[0_8px_20px_rgba(255,1,79,0.28)]'
                      : 'surface-btn text-[#1E2125] dark:text-[#F8FAFC]'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );

  if (embedded) {
    return <div className="mt-16 pt-16 border-t border-[#DCE1E7] dark:border-[#FF014F]/20">{content}</div>;
  }

  return (
    <section id="packages" className="section-divider py-20 lg:py-24">
      {content}
    </section>
  );
}
