import type { TimelineEntry } from '../data/portfolioData';

interface TimelineColumnProps {
  kicker?: string;
  heading?: string;
  items: TimelineEntry[];
}

/** Renders a vertical timeline rail of experience or education cards. */
export function TimelineColumn({ kicker, heading, items }: TimelineColumnProps) {
  return (
    <div>
      {kicker && (
        <p className="text-[13px] font-semibold text-[#FF014F] mb-1.5 tabular-nums">
          {kicker}
        </p>
      )}
      {heading && (
        <h3 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1E2125] dark:text-[#F8FAFC] mb-8">
          {heading}
        </h3>
      )}

      <div className="relative pl-7 space-y-7">
        {/* Vertical Timeline Rail */}
        <div
          aria-hidden="true"
          className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-[#D4DCE4] dark:bg-[#272736]"
        />

        {items.map((item) => (
          <div key={item.id} className="group relative">
            {/* Circular Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[27px] top-8 w-4 h-4 rounded-full border-[3px] border-[#D4DCE4] dark:border-[#FF014F]/45 bg-[#ECF0F3] dark:bg-[#08080B] transition-colors duration-150 group-hover:border-[#FF014F] group-hover:bg-[#FF014F]"
            />

            <div className="surface-card-hover rounded-2xl p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#DCE1E7] dark:border-[#FF014F]/20">
                <div className="min-w-0">
                  <h4 className="text-[19px] font-bold text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors duration-150">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                    <span>{item.organization}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{item.period}</span>
                  </p>
                </div>
                <span className="text-[13px] font-semibold text-[#FF014F] whitespace-nowrap shrink-0 tabular-nums">
                  {item.highlight}
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                {item.description}
              </p>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 text-[14px] leading-[1.6] text-[#3C3E41] dark:text-[#D4D4D8] list-disc pl-5 marker:text-[#FF014F]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
