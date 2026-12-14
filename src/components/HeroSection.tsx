import { useState } from 'react';
import { ArrowDownRight, Download, Heart, Instagram, Mail } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
  onPortfolioClick: () => void;
  onResumeClick: () => void;
}

function TechIcons({ onResumeJump }: { onResumeJump: () => void }) {
  return (
    <>
      {/* React.js */}
      <button
        type="button"
        onClick={onResumeJump}
        title="React.js — Frontend Engineering"
        aria-label="React.js skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#0284C7] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" />
        </svg>
      </button>

      {/* Next.js */}
      <button
        type="button"
        onClick={onResumeJump}
        title="Next.js — Full-Stack React Framework"
        aria-label="Next.js skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 15.5V8.5l7.5 9.5" />
          <path d="M15 8.5v4" />
        </svg>
      </button>

      {/* Angular */}
      <button
        type="button"
        onClick={onResumeJump}
        title="Angular — Scalable Web Applications"
        aria-label="Angular skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#DD0031] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M12 2.2 3.2 5.4l1.4 11.4L12 21.8l7.4-5 1.4-11.4L12 2.2Z"
            fill="#DD0031"
          />
          <path
            d="M12 2.2v19.6l7.4-5 1.4-11.4L12 2.2Z"
            fill="#C3002F"
          />
          <path
            d="M12 5.5 7.4 16h1.8l.9-2.3h3.8l.9 2.3h1.8L12 5.5Zm1.3 6.7h-2.6L12 8.9l1.3 3.3Z"
            fill="#FFFFFF"
          />
        </svg>
      </button>

      {/* TypeScript */}
      <button
        type="button"
        onClick={onResumeJump}
        title="TypeScript — Type-Safe Frontend Code"
        aria-label="TypeScript skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#3178C6" />
          <path
            d="M7.5 11.2h5.2v1.5h-1.8v5.8H9.2v-5.8H7.5v-1.5Zm9.6 1.5c-.7-.3-1.4-.4-2-.1-.5.2-.7.6-.5 1 .1.4.6.6 1.4.9 1.4.5 2.2 1.2 2.2 2.4 0 1.4-1.1 2.3-2.9 2.3-1 0-1.9-.2-2.5-.6l.5-1.4c.6.3 1.3.5 2 .5.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.3-1-1.3-.5-2.2-1.1-2.2-2.3 0-1.3 1.1-2.3 2.8-2.3.9 0 1.6.2 2.1.4l-.8 1Z"
            fill="#FFFFFF"
          />
        </svg>
      </button>

      {/* Figma */}
      <button
        type="button"
        onClick={onResumeJump}
        title="Figma — UI/UX & Component Systems"
        aria-label="Figma skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M9 2h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
          <path d="M12 2h3a3 3 0 1 1 0 6h-3V2Z" fill="#FF7262" />
          <path d="M12 11a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z" fill="#1ABCFE" />
          <path d="M6 17a3 3 0 0 1 3-3h3v3a3 3 0 1 1-6 0Z" fill="#0ACF83" />
          <path d="M6 11a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3Z" fill="#A259FF" />
        </svg>
      </button>

      {/* Tailwind CSS */}
      <button
        type="button"
        onClick={onResumeJump}
        title="Tailwind CSS — Responsive Styling"
        aria-label="Tailwind CSS skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#0EA5E9] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.65 14.47 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35-.98-1-2.12-2.15-4.59-2.15Z" />
        </svg>
      </button>

      {/* WordPress */}
      <button
        type="button"
        onClick={onResumeJump}
        title="WordPress — CMS & Business Websites"
        aria-label="WordPress skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#21759B] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M6.2 8.7 9.6 18l2.4-6.4L14.5 18l2.7-7.7c.4-1.1.2-2.1-.4-2.8" />
          <path d="M5.4 8.7h2.4M10.8 8.7h2.4" />
        </svg>
      </button>

      {/* Webflow */}
      <button
        type="button"
        onClick={onResumeJump}
        title="Webflow — Visual Web Development"
        aria-label="Webflow skills"
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#146EF5] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M19.8 6.5 16.4 17.5h-3.1l1.4-4.7h-.1c-1.1 1.9-2.7 3.7-5.2 4.7H6.2l2.1-6.9h-.1c-.8 1.5-2.1 2.7-3.7 3.4l.8-2.8c1.6-.9 2.9-2.3 3.6-4.7h3.2l-1.3 4.6h.1c1.1-2 2.7-3.8 4.9-4.6h4Z" />
        </svg>
      </button>
    </>
  );
}

function SocialIcons({ onContactClick }: { onContactClick: () => void }) {
  return (
    <>
      <a
        href={PROFILE.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        title={`Instagram (${PROFILE.instagramHandle})`}
        aria-label={`Instagram ${PROFILE.instagramHandle}`}
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125]"
      >
        <Instagram className="w-5 h-5" />
      </a>

      <a
        href={PROFILE.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        title="LinkedIn"
        aria-label="LinkedIn profile"
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125]"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>

      <a
        href={PROFILE.socials.dribbble}
        target="_blank"
        rel="noopener noreferrer"
        title="Dribbble"
        aria-label="Dribbble profile"
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125]"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      </a>

      <button
        type="button"
        onClick={onContactClick}
        title={`Email ${PROFILE.email}`}
        aria-label="Send an email"
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125] cursor-pointer"
      >
        <Mail className="w-5 h-5" />
      </button>
    </>
  );
}

export function HeroSection({
  onContactClick,
  onPortfolioClick,
  onResumeClick,
}: HeroSectionProps) {
  const [cutoutError, setCutoutError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#ECF0F3] pt-10 sm:pt-14 pb-16 lg:pb-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Centered Editorial Opening Banner matching InBio Designer Two Light */}
        <div className="relative flex flex-col items-center text-center pt-2 sm:pt-4">
          {/* Desktop Left Edge Dock: Core Design & Frontend Stack Icons (2x4 Grid) */}
          <aside
            aria-label="Core frontend and design tools"
            className="hidden xl:flex flex-col items-center gap-3 absolute left-0 top-[44%] -translate-y-1/2 z-30"
          >
            <span className="text-[11px] font-semibold text-[#64707D] tracking-wide">
              Stack
            </span>
            <div className="grid grid-cols-2 gap-3">
              <TechIcons onResumeJump={onResumeClick} />
            </div>
          </aside>

          {/* Desktop Right Edge Dock: Social & Contact Icons */}
          <aside
            aria-label="Social and contact profiles"
            className="hidden xl:flex flex-col items-center gap-3 absolute right-0 top-[44%] -translate-y-1/2 z-30"
          >
            <span className="text-[11px] font-semibold text-[#64707D] tracking-wide">
              Social
            </span>
            <div className="flex flex-col items-center gap-3">
              <SocialIcons onContactClick={onContactClick} />
            </div>
          </aside>

          {/* Top Editorial Profile Sub-Description */}
          <p className="relative z-30 max-w-[960px] font-[var(--font-serif)] text-[clamp(0.95rem,1.35vw,1.22rem)] font-normal text-[#3C3E41] tracking-[-0.01em] leading-relaxed">
            <span className="font-semibold text-[#1E2125]">{PROFILE.name}</span> — Software Engineer &amp; UI/UX Designer crafting responsive web applications,
            <br className="hidden md:inline" />{' '}
            scalable React systems, and intuitive digital experiences.
          </p>

          {/* Layered Typography + Overlapping Cutout Portrait Stage */}
          <div className="relative w-full max-w-[1160px] mx-auto mt-2 sm:mt-4 min-h-[460px] sm:min-h-[560px] lg:min-h-[650px] flex flex-col items-center justify-start">
            {/* Layer 1 (Top Bold Solid Crimson Sans — layered on top of portrait hairline, cleanly above eyes) */}
            <h1 className="relative z-30 pointer-events-none select-none font-[var(--font-display)] font-extrabold text-[#FF014F] text-[clamp(2.85rem,7.8vw,7.1rem)] leading-[0.94] tracking-[-0.035em] mt-4 sm:mt-6">
              Webdesigner
            </h1>

            {/* Layer 2 (Hollow Outlined Editorial Serif — sits behind face & shoulders) */}
            <div
              aria-label="and React Developer"
              className="relative z-10 pointer-events-none select-none hero-outline-serif text-[clamp(2.3rem,7.3vw,6.6rem)] font-normal leading-[1.06] tracking-[-0.02em] mt-3 sm:mt-4"
            >
              &amp; React Developer
            </div>

            {/* Subtle Right-Aligned Location Caption */}
            <div className="relative z-30 w-full max-w-[920px] flex justify-center sm:justify-end mt-3 sm:mt-3 sm:pr-6 lg:pr-10">
              <p className="inline-flex items-center gap-1.5 font-[var(--font-serif)] text-[15px] sm:text-[17px] text-[#3C3E41]">
                <span>{PROFILE.shortLocation}</span>
                <Heart
                  aria-hidden="true"
                  className="w-4 h-4 fill-[#FF014F] text-[#FF014F]"
                />
              </p>
            </div>

            {/* Layer 3 (Cutout Designer Portrait — centered between Webdesigner and outlined serif, fading into canvas) */}
            <div className="relative sm:absolute sm:top-[6px] lg:top-[8px] sm:left-1/2 sm:-translate-x-1/2 z-20 w-[300px] sm:w-[440px] lg:w-[540px] h-[400px] sm:h-[540px] lg:h-[630px] -mt-6 sm:mt-0 pointer-events-none flex justify-center overflow-hidden">
              {!cutoutError ? (
                <img
                  src={PROFILE.heroCutoutImage}
                  alt={`${PROFILE.name}, React frontend developer and UI/UX designer`}
                  referrerPolicy="no-referrer"
                  onError={() => setCutoutError(true)}
                  className="w-full h-full object-cover object-top portrait-bottom-fade animate-hero-portrait-rise select-none"
                />
              ) : (
                <div className="w-[300px] h-[360px] rounded-2xl surface-card flex flex-col items-center justify-center p-6">
                  <span className="text-5xl font-extrabold text-[#1E2125]">
                    {PROFILE.monogram}
                  </span>
                  <span className="mt-2 text-sm text-[#64707D]">{PROFILE.name}</span>
                </div>
              )}
            </div>

            {/* Bottom Centered Editorial Experience Marks resting over the soft fade */}
            <div className="relative z-30 mt-6 sm:mt-auto pt-4 sm:pt-56 lg:pt-64 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
              <button
                type="button"
                onClick={onPortfolioClick}
                className="group cursor-pointer text-center transition-opacity duration-150 hover:opacity-75"
              >
                <span className="block font-[var(--font-display)] text-[19px] sm:text-[22px] leading-none font-extrabold tracking-[-0.02em] text-[#1E2125]">
                  io-market
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.2em] font-semibold text-[#64707D]">
                  SOFTWARE ENGINEER
                </span>
              </button>

              <button
                type="button"
                onClick={onPortfolioClick}
                className="group cursor-pointer text-center transition-opacity duration-150 hover:opacity-75"
              >
                <span className="block font-[var(--font-serif)] italic text-[22px] sm:text-[26px] leading-none text-[#1E2125]">
                  Nexus Events
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.2em] font-semibold text-[#64707D]">
                  DIGITAL &amp; WEB
                </span>
              </button>

              <button
                type="button"
                onClick={onPortfolioClick}
                className="group cursor-pointer text-center transition-opacity duration-150 hover:opacity-75"
              >
                <span className="block font-[var(--font-serif)] text-[21px] sm:text-[24px] leading-none font-semibold text-[#1E2125]">
                  Up2Branding
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.2em] font-semibold text-[#64707D]">
                  UI/UX DESIGN
                </span>
              </button>
            </div>
          </div>

          {/* Concise Action Row Below the Editorial Centerpiece */}
          <div className="relative z-30 mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onPortfolioClick}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#FF014F] text-white text-[14px] font-semibold shadow-[0_8px_20px_rgba(255,1,79,0.22)] hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download="Akhil_CA_Resume.pdf"
              className="surface-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className="surface-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              <span>Let&apos;s Work Together</span>
            </button>
          </div>

          {/* Tablet & Mobile Horizontal Icon Dock */}
          <div className="xl:hidden relative z-30 mt-9 flex flex-wrap items-center justify-center gap-8 pt-6 border-t border-[#DCE1E7] w-full">
            <div className="flex flex-col items-center gap-3">
              <span className="text-[12px] font-semibold text-[#64707D]">
                Core Stack
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <TechIcons onResumeJump={onResumeClick} />
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <span className="text-[12px] font-semibold text-[#64707D]">
                Find With Me
              </span>
              <div className="flex items-center gap-3">
                <SocialIcons onContactClick={onContactClick} />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Proof Strip */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="surface-card rounded-xl px-6 py-5 flex flex-col justify-center"
            >
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E2125] tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1 text-[13px] font-medium text-[#64707D]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
