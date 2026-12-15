import {
  ArrowRight,
  ClipboardCheck,
  Code2,
  Lightbulb,
  PenTool,
  Rocket,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { WORKFLOW_STEPS, type WorkflowStep } from '../data/portfolioData';

interface HomeWorkflowSectionProps {
  onStartProject: () => void;
}

function WorkflowIcon({ icon }: { icon: WorkflowStep['icon'] }) {
  const className = 'w-5 h-5 text-[#FF014F]';
  switch (icon) {
    case 'idea':
      return <Lightbulb className={className} strokeWidth={1.9} />;
    case 'strategy':
      return <Target className={className} strokeWidth={1.9} />;
    case 'design':
      return <PenTool className={className} strokeWidth={1.9} />;
    case 'implementation':
      return <Code2 className={className} strokeWidth={1.9} />;
    case 'testing':
      return <ClipboardCheck className={className} strokeWidth={1.9} />;
    case 'security':
      return <ShieldCheck className={className} strokeWidth={1.9} />;
    case 'launch':
      return <Rocket className={className} strokeWidth={1.9} />;
  }
}

/** Displays the 7-stage "Our Workflow — From Idea to Launch" section directly below "How I Can Help!". */
export function HomeWorkflowSection({
  onStartProject,
}: HomeWorkflowSectionProps) {
  return (
    <section id="workflow" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
              Our Workflow
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC] text-balance">
              From Idea to Launch
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
              A structured approach to building quality digital experiences.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartProject}
            className="surface-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[14px] font-semibold text-[#FF014F] cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end min-h-[44px]"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Balanced 12-column editorial grid: 4 steps across row 1 (col-span-3), 3 steps across row 2 (col-span-4) */}
        <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 xl:gap-7">
          {WORKFLOW_STEPS.map((item) => {
            const isTopRow = item.step <= 4;
            const isFinalStep = item.step === WORKFLOW_STEPS.length;

            const spanClass = isTopRow
              ? 'lg:col-span-3'
              : isFinalStep
                ? 'md:col-span-2 lg:col-span-4'
                : 'lg:col-span-4';

            return (
              <li
                key={item.step}
                className={`group surface-card-hover rounded-2xl p-7 flex flex-col justify-between ${spanClass} ${
                  isFinalStep
                    ? 'border border-[#FF014F]/30 dark:border-[#FF014F]/40'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/90 dark:bg-[#191924] dark:border dark:border-[#FF014F]/25 shadow-[3px_3px_10px_#d1d9e6,-3px_-3px_10px_#ffffff] dark:shadow-[0_4px_14px_rgba(0,0,0,0.45)] flex items-center justify-center shrink-0">
                      <WorkflowIcon icon={item.icon} />
                    </div>
                    <span className="text-[28px] leading-none font-extrabold tracking-tight text-[#FF014F]/85 dark:text-[#FF4D88]/90 tabular-nums font-[var(--font-display)]">
                      {item.numberLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[19px] font-bold leading-snug text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors duration-150">
                    {item.step}. {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                    {item.description}
                  </p>
                </div>

                {isFinalStep && (
                  <div className="mt-6 pt-4 border-t border-[#DCE1E7] dark:border-[#FF014F]/20">
                    <button
                      type="button"
                      onClick={onStartProject}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#FF014F] hover:text-[#D90042] transition-colors duration-150 cursor-pointer"
                    >
                      <span>Discuss your launch</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
