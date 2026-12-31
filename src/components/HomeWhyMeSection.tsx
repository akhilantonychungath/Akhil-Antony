import { Gauge, Layers, Palette, Sparkles } from 'lucide-react';

interface WhyMeReason {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'palette' | 'layers' | 'gauge' | 'sparkles';
}

const WHY_ME_REASONS: WhyMeReason[] = [
  {
    id: 'design-to-code',
    number: '01',
    title: 'Design-to-Code Ownership',
    description:
      'From Figma and Adobe XD prototypes to production React, Next.js, and TypeScript—one unified workflow with zero handoff friction.',
    icon: 'palette',
  },
  {
    id: 'scalable-architecture',
    number: '02',
    title: 'Modular React Architecture',
    description:
      'Reusable component systems built with React Hooks, Redux, Zustand, Context API, and Tailwind CSS for clean, maintainable scale.',
    icon: 'layers',
  },
  {
    id: 'performance-seo',
    number: '03',
    title: 'Speed, SEO & Polish',
    description:
      'Responsive cross-browser layouts backed by code splitting, lazy loading, and Lighthouse audits so every launch feels fast and crisp.',
    icon: 'gauge',
  },
  {
    id: 'ai-workflow',
    number: '04',
    title: 'AI-Accelerated Delivery',
    description:
      'Combining 6+ years of engineering craft with Claude, Google AI Studio, OpenAI Codex, and Google Antigravity for rapid prototyping, debugging, and delivery.',
    icon: 'sparkles',
  },
];

function ReasonIcon({ icon }: { icon: WhyMeReason['icon'] }) {
  const iconClass = 'w-6 h-6 text-[#FF014F]';
  switch (icon) {
    case 'palette':
      return <Palette className={iconClass} strokeWidth={1.8} />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.8} />;
    case 'gauge':
      return <Gauge className={iconClass} strokeWidth={1.8} />;
    case 'sparkles':
      return <Sparkles className={iconClass} strokeWidth={1.8} />;
  }
}

/** Displays key reasons to work with Akhil directly before the Contact section on the Hello page. */
export function HomeWhyMeSection() {
  return (
    <section id="home-why-me" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-2xl">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            Why Me
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
            Why Work With Me
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
            Product design sensibility paired with production React &amp; Next.js engineering—focused on clarity, speed, and reliable delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-7">
          {WHY_ME_REASONS.map((reason) => (
            <article
              key={reason.id}
              className="group surface-card-hover rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/90 dark:bg-[#191924] dark:border dark:border-[#FF014F]/25 shadow-[3px_3px_10px_#d1d9e6,-3px_-3px_10px_#ffffff] dark:shadow-[0_4px_14px_rgba(0,0,0,0.45)] flex items-center justify-center">
                    <ReasonIcon icon={reason.icon} />
                  </div>
                  <span className="text-[12px] font-bold text-[#FF014F] tabular-nums">
                    {reason.number}
                  </span>
                </div>

                <h3 className="text-[19px] font-bold text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors duration-150">
                  {reason.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                  {reason.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
