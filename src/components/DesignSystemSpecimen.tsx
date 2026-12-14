export function DesignSystemSpecimen() {
  return (
    <div
      aria-label="Prism UI design system specimen showing typography scale, color tokens, and component primitives"
      className="w-full h-full bg-gradient-to-br from-[#F6F8FA] via-[#EEF2F6] to-[#E3E9EF] p-5 sm:p-6 flex flex-col justify-between select-none"
    >
      {/* Top Specimen Header */}
      <div className="flex items-center justify-between border-b border-[#D6DDE6] pb-3">
        <div>
          <p className="text-[11px] font-semibold text-[#FF014F] tracking-wide">
            Prism UI Tokens
          </p>
          <p className="text-[13px] font-bold text-[#1E2125]">
            Multi-Brand Architecture
          </p>
        </div>
        <span className="text-[11px] font-medium text-[#64707D] tabular-nums">
          64 Components · AA
        </span>
      </div>

      {/* Middle Typography & Color Grid */}
      <div className="grid grid-cols-12 gap-3 my-3">
        <div className="col-span-7 bg-white rounded-lg p-3.5 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex flex-col justify-between">
          <span className="text-[10px] font-medium text-[#64707D]">
            Display Type Scale
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight text-[#1E2125] font-[var(--font-display)]">
              Aa
            </span>
            <span className="text-xs font-semibold text-[#3C3E41]">
              Plus Jakarta Sans
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[10px] text-[#64707D] tabular-nums">
            <span>48 / 1.1</span>
            <span aria-hidden="true">·</span>
            <span>24 / 1.3</span>
            <span aria-hidden="true">·</span>
            <span>15 / 1.6</span>
          </div>
        </div>

        <div className="col-span-5 bg-white rounded-lg p-3.5 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex flex-col justify-between">
          <span className="text-[10px] font-medium text-[#64707D]">
            Core Swatches
          </span>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            <div className="h-6 rounded bg-[#1E2125]" title="#1E2125 Ink" />
            <div className="h-6 rounded bg-[#FF014F]" title="#FF014F Accent" />
            <div className="h-6 rounded bg-[#64707D]" title="#64707D Muted" />
            <div className="h-6 rounded bg-[#E2E8EC] border border-[#CFD7E1]" title="#E2E8EC Canvas" />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Primitives Row */}
      <div className="bg-white rounded-lg p-3 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-[#1E2125] text-white text-[10px] font-semibold">
            Primary
          </span>
          <span className="px-2.5 py-1 rounded bg-[#FF014F] text-white text-[10px] font-semibold">
            Action
          </span>
          <span className="px-2.5 py-1 rounded border border-[#D2DAE3] text-[#3C3E41] text-[10px] font-semibold">
            Ghost
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-7 h-3.5 rounded-full bg-[#FF014F] p-0.5 flex justify-end">
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
          </span>
          <span className="text-[10px] font-medium text-[#64707D] tabular-nums">
            8px grid
          </span>
        </div>
      </div>
    </div>
  );
}
