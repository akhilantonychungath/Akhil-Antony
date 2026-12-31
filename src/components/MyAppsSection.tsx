import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  FolderKanban,
  Globe,
  Layers,
  Sprout,
  X,
} from 'lucide-react';
import {
  MY_APP_CATEGORIES,
  MY_APPS,
  type MyAppCategoryId,
  type MyAppItem,
} from '../data/portfolioData';

interface MyAppsSectionProps {
  activeCategory?: 'all' | MyAppCategoryId;
  onCategoryChange?: (category: 'all' | MyAppCategoryId) => void;
  onInquireApp: (subject: string) => void;
}

const CATEGORY_ICONS: Record<MyAppCategoryId, typeof FolderKanban> = {
  'my-projects': FolderKanban,
  portfolio: Globe,
  commercial: Briefcase,
  erp: Layers,
};

/** Displays apps organized by My Projects, Portfolio, Commercial Project, and ERP Projects. */
export function MyAppsSection({
  activeCategory: controlledCategory,
  onCategoryChange,
  onInquireApp,
}: MyAppsSectionProps) {
  const [internalCategory, setInternalCategory] = useState<
    'all' | MyAppCategoryId
  >('all');
  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = (next: 'all' | MyAppCategoryId) => {
    setInternalCategory(next);
    onCategoryChange?.(next);
  };
  const [selectedApp, setSelectedApp] = useState<MyAppItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedApp) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedApp(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedApp]);

  const visibleCategories =
    activeCategory === 'all'
      ? MY_APP_CATEGORIES
      : MY_APP_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="apps" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
              My Apps
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC] text-balance">
              My Apps &amp; Projects
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
              Explore work across My Projects, Portfolio, Commercial Project, and ERP Projects. Click any project to view its overview, features, and stack.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onInquireApp('Custom App Inquiry')}
            className="surface-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[14px] font-semibold text-[#FF014F] cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end min-h-[44px]"
          >
            <span>Request a Custom App</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-3 border-b border-[#DCE1E7] dark:border-[#FF014F]/20 pb-6"
          role="tablist"
          aria-label="Filter apps by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2.5 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer min-h-[42px] ${
              activeCategory === 'all'
                ? 'bg-[#FF014F] text-white shadow-[0_6px_18px_rgba(255,1,79,0.28)]'
                : 'surface-btn text-[#1E2125] dark:text-[#F8FAFC] hover:text-[#FF014F]'
            }`}
          >
            All Categories
          </button>

          {MY_APP_CATEGORIES.map((category) => {
            const count = MY_APPS.filter(
              (app) => app.categoryId === category.id,
            ).length;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer min-h-[42px] ${
                  isActive
                    ? 'bg-[#FF014F] text-white shadow-[0_6px_18px_rgba(255,1,79,0.28)]'
                    : 'surface-btn text-[#1E2125] dark:text-[#F8FAFC] hover:text-[#FF014F]'
                }`}
              >
                <span>{category.title}</span>
                {count > 0 && (
                  <span
                    className={`text-[12px] font-bold tabular-nums ${
                      isActive
                        ? 'text-white/90'
                        : 'text-[#FF014F]'
                    }`}
                  >
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Grouped App Sections */}
        <div className="mt-12 space-y-14">
          {visibleCategories.map((category) => {
            const appsInCategory = MY_APPS.filter(
              (app) => app.categoryId === category.id,
            );
            const Icon = CATEGORY_ICONS[category.id];

            return (
              <div
                key={category.id}
                id={`apps-${category.id}`}
                className="scroll-mt-24"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DCE1E7]/80 dark:border-[#FF014F]/15">
                  <div className="flex items-start gap-3.5">
                    <span className="w-11 h-11 rounded-xl surface-card flex items-center justify-center text-[#FF014F] shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-[-0.015em] text-[#1E2125] dark:text-[#F8FAFC]">
                        {category.title}
                      </h2>
                      <p className="mt-1 text-[14.5px] leading-[1.6] text-[#3C3E41] dark:text-[#D4D4D8] max-w-2xl">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>

                {appsInCategory.length > 0 ? (
                  <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-8">
                    {appsInCategory.map((app) => {
                      const imgFailed = Boolean(failedImages[app.id]);
                      return (
                        <article
                          key={app.id}
                          onClick={() => setSelectedApp(app)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedApp(app);
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label={`View details for ${app.name}`}
                          className="group surface-card-hover rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF014F]"
                        >
                          <div>
                            <div className="p-4 pb-0">
                              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F]">
                                {!imgFailed ? (
                                  <img
                                    src={app.image}
                                    alt={`${app.name} — ${app.subtitle}`}
                                    referrerPolicy="no-referrer"
                                    onError={() =>
                                      setFailedImages((prev) => ({
                                        ...prev,
                                        [app.id]: true,
                                      }))
                                    }
                                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                                  />
                                ) : (
                                  <div className="w-full h-full bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] dark:from-[#0F241B] dark:to-[#132C21] flex flex-col items-center justify-center p-6 text-center">
                                    <Sprout className="w-10 h-10 text-[#15803D] dark:text-[#4ADE80]" />
                                    <span className="mt-3 text-[16px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                                      {app.name}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="p-6">
                              <p className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                                <span className="text-[#FF014F]">
                                  {app.category}
                                </span>
                                <span aria-hidden="true" className="mx-1.5">
                                  ·
                                </span>
                                <span>{app.platform}</span>
                              </p>

                              <h3 className="mt-2 text-[22px] font-bold text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors duration-150">
                                {app.name}
                              </h3>

                              <p className="mt-2 text-[14.5px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                                {app.shortDescription}
                              </p>

                              <p className="mt-4 pt-4 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 text-[12.5px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                                {app.techStack.join(' · ')}
                              </p>
                            </div>
                          </div>

                          <div className="px-6 pb-6">
                            <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#FF014F] group-hover:text-[#D90042] transition-colors">
                              <span>View Project Details</span>
                              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-7 surface-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div>
                      <p className="text-[16px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                        {category.emptyMessage}
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.6] text-[#64707D] dark:text-[#A1A1AA]">
                        Have a requirement in mind? Reach out to start a conversation.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInquireApp(category.inquirySubject)}
                      className="surface-btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[13.5px] font-semibold text-[#FF014F] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center min-h-[44px]"
                    >
                      <span>{category.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* App Project Details Modal */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-detail-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#1E2125]/65 dark:bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedApp(null)}
          />

          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#ECF0F3] dark:bg-[#0F0F16] border border-white/80 dark:border-[#FF014F]/25 shadow-[0_24px_70px_rgba(15,23,42,0.35)]">
            <button
              type="button"
              onClick={() => setSelectedApp(null)}
              aria-label="Close project details"
              className="surface-btn absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] hover:text-[#FF014F] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-4 sm:p-6 pb-0">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F]">
                {!failedImages[selectedApp.id] ? (
                  <img
                    src={selectedApp.image}
                    alt={`${selectedApp.name} — ${selectedApp.subtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [selectedApp.id]: true,
                      }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] dark:from-[#0F241B] dark:to-[#132C21] flex flex-col items-center justify-center p-6 text-center">
                    <Sprout className="w-12 h-12 text-[#15803D] dark:text-[#4ADE80]" />
                    <span className="mt-3 text-xl font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      {selectedApp.name}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-[12.5px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                  <span className="text-[#FF014F]">{selectedApp.category}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedApp.platform}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedApp.role}</span>
                </p>
                <h2
                  id="app-detail-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E2125] dark:text-[#F8FAFC]"
                >
                  {selectedApp.name}
                </h2>
                <p className="mt-1 text-[15px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                  {selectedApp.subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                  Project Overview
                </h3>
                <p className="mt-2 text-[15px] leading-[1.72] text-[#3C3E41] dark:text-[#D4D4D8]">
                  {selectedApp.overview}
                </p>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                  Key Features
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {selectedApp.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[14.5px] leading-snug text-[#3C3E41] dark:text-[#D4D4D8]"
                    >
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#FF014F] shrink-0 mt-0.5"
                        strokeWidth={2.3}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                    Built With
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    {selectedApp.techStack.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const subject = selectedApp.inquirySubject;
                      setSelectedApp(null);
                      onInquireApp(subject);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF014F] hover:bg-[#D90042] text-white text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    <span>Ask About This App</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedApp(null)}
                    className="surface-btn px-5 py-3 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
