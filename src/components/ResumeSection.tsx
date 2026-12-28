import { useState } from 'react';
import { Check, Code2, Download } from 'lucide-react';
import {
  DESIGN_SKILLS,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PROFILE,
  SKILL_CATEGORIES,
  TECHNICAL_SKILLS,
  type SkillMetric,
} from '../data/portfolioData';
import { TimelineColumn } from './TimelineColumn';

type ResumeTab = 'education' | 'skills' | 'experience' | 'stack';

const TABS: { id: ResumeTab; label: string }[] = [
  { id: 'education', label: 'Education & Experience' },
  { id: 'skills', label: 'Professional Skills' },
  { id: 'experience', label: 'Work History' },
  { id: 'stack', label: 'Tech Stack & AI Tools' },
];

function SkillGroup({
  kicker,
  heading,
  skills,
}: {
  kicker: string;
  heading: string;
  skills: SkillMetric[];
}) {
  return (
    <div>
      <p className="text-[13px] font-semibold text-[#FF014F] mb-1.5">{kicker}</p>
      <h3 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1E2125] dark:text-[#F8FAFC] mb-8">
        {heading}
      </h3>
      <ul className="surface-card rounded-2xl p-7 sm:p-8 divide-y divide-[#DCE1E7] dark:divide-[#FF014F]/20">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center gap-3.5 py-4 first:pt-0 last:pb-0"
          >
            <span className="w-7 h-7 rounded-lg bg-white dark:bg-[#191924] dark:border dark:border-[#FF014F]/25 shadow-sm flex items-center justify-center text-[#FF014F] shrink-0">
              <Check aria-hidden="true" className="w-4 h-4" strokeWidth={2.3} />
            </span>
            <span className="text-[15px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
              {skill.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResumeSection() {
  const [activeTab, setActiveTab] = useState<ResumeTab>('education');

  return (
    <section id="resume" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            6+ Years of Experience · {PROFILE.resumeName}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
            My Resume
          </h2>
          <a
            href={PROFILE.resumePdfUrl}
            download="Akhil_Antony_Resume.pdf"
            className="mt-5 surface-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 min-h-[42px]"
          >
            <Download className="w-4 h-4" />
            <span>Download Full Resume (PDF)</span>
          </a>
        </div>

        {/* Signature InBio 4-Tab Bar */}
        <div
          role="tablist"
          aria-label="Resume sections"
          className="mt-10 surface-card rounded-xl p-1.5 grid grid-cols-2 lg:grid-cols-4 gap-1.5"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-4 rounded-lg text-[14px] sm:text-[15px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 min-h-[52px] ${
                  isActive
                    ? 'bg-white dark:bg-[#FF014F] text-[#FF014F] dark:text-white shadow-[0_4px_14px_rgba(30,33,37,0.08)] dark:shadow-[0_6px_18px_rgba(255,1,79,0.28)]'
                    : 'text-[#1E2125] dark:text-[#D4D4D8] hover:text-[#FF014F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div className="mt-12" role="tabpanel">
          {activeTab === 'education' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
              <div>
                <TimelineColumn
                  kicker="Bharathiar University, Coimbatore"
                  heading="Education & Qualifications"
                  items={EDUCATION_TIMELINE}
                />
                {/* Profile Summary Card below Education to balance column height */}
                <div className="mt-10 surface-card rounded-2xl p-7">
                  <p className="text-[13px] font-semibold text-[#FF014F] mb-1.5">
                    Profile Summary
                  </p>
                  <h4 className="text-[20px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                    {PROFILE.resumeName} — {PROFILE.roleTitle}
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
                    {PROFILE.bio}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
                    Additionally, a Software Developer with expertise in software design, installation, testing, and maintenance across various platforms and programming languages. Demonstrated ability to integrate technologies, streamline workflows, and deliver impactful digital solutions.
                  </p>
                </div>
              </div>
              <TimelineColumn
                kicker="Jan 2020 – Present"
                heading="Professional Experience"
                items={EXPERIENCE_TIMELINE}
              />
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                <SkillGroup
                  kicker="Front-End & UI/UX Craft"
                  heading="Frontend & Design Skills"
                  skills={DESIGN_SKILLS}
                />
                <SkillGroup
                  kicker="APIs, Quality & Full-Stack"
                  heading="Engineering & Delivery Skills"
                  skills={TECHNICAL_SKILLS}
                />
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
              <TimelineColumn
                kicker="2020 – Present"
                heading="Career Timeline"
                items={EXPERIENCE_TIMELINE}
              />
              <div>
                <p className="text-[13px] font-semibold text-[#FF014F] mb-1.5">
                  Core Strengths
                </p>
                <h3 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1E2125] dark:text-[#F8FAFC] mb-8">
                  How I Build &amp; Deliver
                </h3>
                <div className="space-y-6">
                  <div className="surface-card rounded-2xl p-7">
                    <h4 className="text-[18px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      01. Modular React &amp; Next.js Architecture
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                      Designing reusable component systems with React Hooks, Context API, Redux, Zustand, and TypeScript—keeping codebases clean, testable, and easy to scale across teams.
                    </p>
                  </div>
                  <div className="surface-card rounded-2xl p-7">
                    <h4 className="text-[18px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      02. Research-Backed UI/UX &amp; Performance
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                      Combining user research and Figma prototyping with code splitting, lazy loading, cross-browser compatibility, SEO strategies, and Lighthouse audits.
                    </p>
                  </div>
                  <div className="surface-card rounded-2xl p-7">
                    <h4 className="text-[18px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      03. AI-Powered Development Workflows
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                      Leveraging Google AI Studio, OpenAI Codex, and Google Antigravity for AI-assisted coding, debugging, code refactoring, and rapid prototyping to accelerate project delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stack' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {SKILL_CATEGORIES.map((group) => (
                <div
                  key={group.id}
                  className="surface-card-hover rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#FF014F]">
                      <Code2 className="w-4 h-4 shrink-0" />
                      <span>{group.subtitle}</span>
                    </div>
                    <h3 className="mt-2.5 text-[20px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      {group.title}
                    </h3>
                    <p className="mt-4 pt-4 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 text-[14px] leading-[1.85] text-[#3C3E41] dark:text-[#D4D4D8]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
