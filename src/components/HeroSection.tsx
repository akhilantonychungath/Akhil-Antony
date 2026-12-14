import { useState, type ReactNode } from 'react';
import {
  ArrowDownRight,
  Globe,
  Heart,
  Instagram,
  Layers,
  Layout,
  Mail,
  Sparkles,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: (subject?: string) => void;
  onServicesClick: () => void;
  onResumeClick: () => void;
}

const BANNER_PROJECT_BUTTONS = [
  {
    id: 'web-app',
    label: 'Click for Web Application',
    subject: 'Web Application Inquiry',
    icon: 'layers',
  },
  {
    id: 'website',
    label: 'Click for Website',
    subject: 'Website Inquiry',
    icon: 'globe',
  },
  {
    id: 'portfolio',
    label: 'Click for Portfolio',
    subject: 'Portfolio Website Inquiry',
    icon: 'layout',
  },
] as const;

interface AiToolBadge {
  id: string;
  name: string;
  title: string;
  colorClass: string;
  icon: ReactNode;
}

const AI_TOOLS: AiToolBadge[] = [
  {
    id: 'claude',
    name: 'Claude',
    title: 'Claude — Architecture, Reasoning & Code Review',
    colorClass: 'text-[#D97757]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      </svg>
    ),
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    title: 'Google Antigravity — Agentic IDE & Autonomous Builds',
    colorClass: 'text-[#FF014F]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5 5 19.5l7-3.5 7 3.5L12 3.5Z" />
        <path d="M8.5 14.5h7" />
      </svg>
    ),
  },
  {
    id: 'ai-studio',
    name: 'AI Studio',
    title: 'Google AI Studio — Gemini Prototyping & Prompts',
    colorClass: 'text-[#2563EB]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
        <path d="M12 2.5c.45 4.45 4.05 8.05 8.5 8.5-4.45.45-8.05 4.05-8.5 8.5-.45-4.45-4.05-8.05-8.5-8.5 4.45-.45 8.05-4.05 8.5-8.5Z" />
        <circle cx="18.5" cy="5.5" r="1.5" />
      </svg>
    ),
  },
  {
    id: 'codex',
    name: 'Codex',
    title: 'OpenAI Codex — Rapid Code Generation & Refactoring',
    colorClass: 'text-[#10A37F]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 8.5 4.5 12l4 3.5" />
        <path d="M15.5 8.5 19.5 12l-4 3.5" />
        <path d="m13.5 6.5-3 11" />
      </svg>
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    title: 'Cursor — AI-Native Code Editing',
    colorClass: 'text-[#1E2125] dark:text-[#F8FAFC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="m10 8.5 6 3.5-2.6.9-.9 2.6L10 8.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    title: 'GitHub Copilot — Inline Pair Programming',
    colorClass: 'text-[#6E40C9]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="7" width="17" height="10.5" rx="4.5" />
        <path d="M8.5 12v1.5M15.5 12v1.5" strokeWidth="2.2" />
        <path d="M9 4.5c1-.8 5-.8 6 0" />
      </svg>
    ),
  },
];

function AiToolButtons({
  onResumeJump,
  layout,
}: {
  onResumeJump: () => void;
  layout: 'vertical' | 'wrap';
}) {
  return (
    <div
      className={
        layout === 'vertical'
          ? 'flex flex-col items-stretch gap-2'
          : 'grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full max-w-md'
      }
    >
      {AI_TOOLS.map((tool) => (
        <button
          key={tool.id}
          type="button"
          onClick={onResumeJump}
          title={tool.title}
          aria-label={`${tool.name} — view AI workflow skills`}
          className={`surface-card-hover px-3 py-2 rounded-xl inline-flex items-center gap-2 cursor-pointer min-h-[38px] ${
            layout === 'wrap' ? 'justify-center w-full' : ''
          }`}
        >
          <span className={`shrink-0 ${tool.colorClass}`}>{tool.icon}</span>
          <span className="text-[12px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap">
            {tool.name}
          </span>
        </button>
      ))}
    </div>
  );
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
        className="surface-card-hover w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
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
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC]"
      >
        <Instagram className="w-5 h-5" />
      </a>

      <a
        href={PROFILE.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        title="LinkedIn"
        aria-label="LinkedIn profile"
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC]"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => onContactClick()}
        title={`Email ${PROFILE.email}`}
        aria-label="Send an email"
        className="surface-btn w-[48px] h-[48px] rounded-xl flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
      >
        <Mail className="w-5 h-5" />
      </button>
    </>
  );
}

export function HeroSection({
  onContactClick,
  onServicesClick,
  onResumeClick,
}: HeroSectionProps) {
  const [cutoutError, setCutoutError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#ECF0F3] dark:bg-[#08080B] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,1,79,0.14)_0%,transparent_58%)] pb-16 lg:pb-24 transition-colors duration-200"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Centered Editorial Opening Banner framed within initial viewport */}
        <div className="relative min-h-[calc(100svh-76px)] flex flex-col items-center justify-center text-center py-6 sm:py-10">
          {/* Desktop Left Edge Dock: Core Design & Frontend Stack Icons (2x4 Grid) */}
          <aside
            aria-label="Core frontend and design tools"
            className="hidden xl:flex flex-col items-center gap-3 absolute left-0 top-[44%] -translate-y-1/2 z-30"
          >
            <span className="text-[11px] font-semibold text-[#64707D] dark:text-[#A1A1AA] tracking-wide">
              Stack
            </span>
            <div className="grid grid-cols-2 gap-3">
              <TechIcons onResumeJump={onResumeClick} />
            </div>
          </aside>

          {/* Desktop Right Edge Dock: AI Tools + Social & Contact Icons */}
          <aside
            aria-label="AI tools and social profiles"
            className="hidden xl:flex items-start gap-4 absolute right-0 top-[44%] -translate-y-1/2 z-30"
          >
            <div className="flex flex-col items-center gap-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64707D] dark:text-[#A1A1AA] tracking-wide">
                <Sparkles aria-hidden="true" className="w-3 h-3 text-[#FF014F]" />
                <span>AI Tools</span>
              </span>
              <AiToolButtons onResumeJump={onResumeClick} layout="vertical" />
            </div>

            <div className="flex flex-col items-center gap-3">
              <span className="text-[11px] font-semibold text-[#64707D] dark:text-[#A1A1AA] tracking-wide">
                Social
              </span>
              <div className="flex flex-col items-center gap-3">
                <SocialIcons onContactClick={onContactClick} />
              </div>
            </div>
          </aside>

          {/* Top Editorial Profile Sub-Description */}
          <p className="relative z-30 max-w-[1060px] font-[var(--font-serif)] text-[clamp(0.88rem,1.15vw,1.08rem)] font-normal text-[#3C3E41] dark:text-[#D4D4D8] tracking-[-0.01em] leading-snug">
            <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">{PROFILE.name}</span> — Software Engineer &amp; UI/UX Designer crafting scalable, intuitive web experiences.
          </p>

          {/* Layered Typography + Overlapping Cutout Portrait Stage */}
          <div className="relative w-full max-w-[1160px] mx-auto mt-2 sm:mt-3 min-h-[430px] sm:min-h-[545px] lg:min-h-[590px] xl:min-h-[625px] flex flex-col items-center justify-start">
            {/* Layer 1 (Top Bold Solid Crimson Sans — positioned cleanly above the portrait head) */}
            <h1 className="relative z-30 pointer-events-none select-none font-[var(--font-display)] font-extrabold text-[#FF014F] text-[clamp(2.15rem,6.2vw,5.6rem)] leading-[0.94] tracking-[-0.035em] mt-1 sm:mt-2 whitespace-nowrap">
              Product Manager
            </h1>

            {/* Layer 2 (Hollow Outlined Editorial Serif — sits behind head & shoulders) */}
            <div
              aria-label="and Web Developer"
              className="relative z-10 pointer-events-none select-none hero-outline-serif text-[clamp(2.15rem,6.3vw,5.5rem)] font-normal leading-[1.04] tracking-[-0.02em] mt-2 sm:mt-3"
            >
              &amp; Web Developer
            </div>

            {/* Subtle Right-Aligned Location Caption */}
            <div className="relative z-30 w-full max-w-[900px] flex justify-center sm:justify-end mt-2.5 sm:pr-6 lg:pr-10">
              <p className="inline-flex items-center gap-1.5 font-[var(--font-serif)] text-[14px] sm:text-[16px] text-[#3C3E41] dark:text-[#D4D4D8]">
                <span>{PROFILE.shortLocation}</span>
                <Heart
                  aria-hidden="true"
                  className="w-4 h-4 fill-[#FF014F] text-[#FF014F]"
                />
              </p>
            </div>

            {/* Layer 3 (Cutout Designer Portrait — positioned below Product Manager with feathered edges blending into canvas) */}
            <div className="relative sm:absolute sm:top-[94px] lg:top-[116px] xl:top-[124px] sm:left-1/2 sm:-translate-x-1/2 z-20 w-[280px] sm:w-[410px] lg:w-[475px] xl:w-[500px] h-[330px] sm:h-[450px] lg:h-[475px] xl:h-[500px] mt-3 sm:mt-0 pointer-events-none flex justify-center overflow-hidden portrait-edge-smudge">
              {!cutoutError ? (
                <>
                  <img
                    src={PROFILE.heroCutoutImage}
                    alt={`${PROFILE.name}, Product Manager and Web Developer`}
                    referrerPolicy="no-referrer"
                    onError={() => setCutoutError(true)}
                    className="w-full h-full object-cover object-top portrait-bottom-fade animate-hero-portrait-rise select-none dark:brightness-[0.94] dark:contrast-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#ECF0F3] via-[#ECF0F3]/45 to-transparent dark:from-[#08080B] dark:via-[#08080B]/50 dark:to-transparent"
                  />
                </>
              ) : (
                <div className="w-[300px] h-[360px] rounded-2xl surface-card flex flex-col items-center justify-center p-6">
                  <span className="text-5xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                    {PROFILE.monogram}
                  </span>
                  <span className="mt-2 text-sm text-[#64707D] dark:text-[#A1A1AA]">{PROFILE.name}</span>
                </div>
              )}
            </div>

            {/* Bottom Centered Editorial Experience Marks resting over the soft fade */}
            <div className="relative z-30 mt-5 sm:mt-auto pt-3 sm:pt-64 lg:pt-72 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
              <button
                type="button"
                onClick={onResumeClick}
                className="group cursor-pointer text-center transition-opacity duration-150 hover:opacity-75"
              >
                <span className="block font-[var(--font-display)] text-[19px] sm:text-[22px] leading-none font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
                  io-market
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.2em] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                  SOFTWARE ENGINEER
                </span>
              </button>

              <button
                type="button"
                onClick={onResumeClick}
                className="group cursor-pointer text-center transition-opacity duration-150 hover:opacity-75"
              >
                <span className="block font-[var(--font-serif)] italic text-[22px] sm:text-[26px] leading-none text-[#1E2125] dark:text-[#F8FAFC]">
                  Nexus Events
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.2em] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                  DIGITAL &amp; WEB
                </span>
              </button>

              <button
                type="button"
                onClick={onResumeClick}
                className="group cursor-pointer text-center transition-opacity duration-150 hover:opacity-75"
              >
                <span className="block font-[var(--font-serif)] text-[21px] sm:text-[24px] leading-none font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                  Up2Branding
                </span>
                <span className="block mt-1 text-[10px] tracking-[0.2em] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                  UI/UX DESIGN
                </span>
              </button>
            </div>
          </div>

          {/* Single-Line Action Row (equal-width grid on mobile & tablet) */}
          <div className="relative z-30 mt-7 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap lg:items-center lg:justify-center gap-3 w-full max-w-xl lg:max-w-none lg:w-auto">
            <button
              type="button"
              onClick={onServicesClick}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF014F] text-white text-[13.5px] font-semibold shadow-[0_8px_20px_rgba(255,1,79,0.22)] hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
            {BANNER_PROJECT_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => onContactClick(btn.subject)}
                className="w-full lg:w-auto surface-card-hover inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[13.5px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] hover:text-[#FF014F] dark:hover:text-[#FF4D88] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {btn.icon === 'layers' && (
                  <Layers aria-hidden="true" className="w-4 h-4 text-[#FF014F]" />
                )}
                {btn.icon === 'globe' && (
                  <Globe aria-hidden="true" className="w-4 h-4 text-[#FF014F]" />
                )}
                {btn.icon === 'layout' && (
                  <Layout aria-hidden="true" className="w-4 h-4 text-[#FF014F]" />
                )}
                <span>{btn.label}</span>
                <ArrowDownRight aria-hidden="true" className="w-3.5 h-3.5 opacity-75" />
              </button>
            ))}
          </div>

          {/* Tablet & Mobile Horizontal Icon Dock */}
          <div className="xl:hidden relative z-30 mt-9 flex flex-wrap items-center justify-center gap-8 pt-6 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 w-full">
            <div className="flex flex-col items-center gap-3">
              <span className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                Core Stack
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <TechIcons onResumeJump={onResumeClick} />
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                <Sparkles aria-hidden="true" className="w-3.5 h-3.5 text-[#FF014F]" />
                <span>AI Tools</span>
              </span>
              <AiToolButtons onResumeJump={onResumeClick} layout="wrap" />
            </div>
            <div className="flex flex-col items-center gap-3">
              <span className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                Find With Me
              </span>
              <div className="flex items-center gap-3">
                <SocialIcons onContactClick={onContactClick} />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Proof Strip (below initial fold) */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="surface-card rounded-xl px-6 py-5 flex flex-col justify-center"
            >
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1 text-[13px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
