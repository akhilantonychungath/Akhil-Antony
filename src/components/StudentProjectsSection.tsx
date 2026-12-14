import { useEffect, useState } from 'react';
import { ArrowUpRight, GraduationCap, Layers, MessageSquare, X } from 'lucide-react';
import {
  STUDENT_PROJECTS,
  type StudentProject,
  type StudentProjectCategory,
} from '../data/portfolioData';
import { ProjectVisualSpecimen } from './ProjectVisualSpecimen';

interface StudentProjectsSectionProps {
  onRequestStudentProject: (projectTitle: string) => void;
}

const STUDENT_CATEGORIES: StudentProjectCategory[] = [
  'All',
  'Web Applications',
  'UI/UX Designs',
  'Full-Stack',
];

export function StudentProjectsSection({
  onRequestStudentProject,
}: StudentProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<StudentProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === 'All'
      ? STUDENT_PROJECTS
      : STUDENT_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="student-projects" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Centered Header + Filter Controls */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            Academic &amp; Final-Year Builds
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
            Student Projects &amp; Web Applications
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.72] text-[#3C3E41] dark:text-[#D4D4D8]">
            Modern web application designs and full-stack project architectures built for BCA, MCA, and engineering students—pairing clean UI/UX prototypes with React, Next.js, Angular, and scalable APIs.
          </p>

          <div
            role="tablist"
            aria-label="Filter student projects"
            className="mt-8 surface-card rounded-xl p-1.5 flex flex-wrap items-center justify-center gap-1"
          >
            {STUDENT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 min-h-[40px] ${
                    isActive
                      ? 'bg-white dark:bg-[#FF014F] text-[#FF014F] dark:text-white shadow-[0_2px_10px_rgba(30,33,37,0.08)] dark:shadow-[0_4px_14px_rgba(255,1,79,0.28)]'
                      : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:text-[#FF014F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Student Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-8">
          {filtered.map((project) => {
            const imgFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  {/* 4:3 Visual Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect student project ${project.title}`}
                    className="block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F] cursor-pointer text-left"
                  >
                    {project.specimenVariant ? (
                      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                        <ProjectVisualSpecimen variant={project.specimenVariant} />
                      </div>
                    ) : project.image && !imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#E2E8EC]">
                        <span className="text-sm font-semibold text-[#3C3E41]">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Clean Unboxed Metadata Row */}
                  <div className="mt-5 flex items-center justify-between gap-2 text-[12px] font-semibold">
                    <span className="text-[#FF014F]">{project.category}</span>
                    <span className="text-[#64707D] dark:text-[#A1A1AA]">{project.level}</span>
                  </div>

                  {/* Title & Short Description */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-2.5 text-left w-full cursor-pointer"
                  >
                    <h3 className="text-[19px] font-bold leading-[1.35] text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors duration-150 inline">
                      {project.title}
                      <ArrowUpRight className="inline-block w-4 h-4 ml-1.5 -mt-0.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                    </h3>
                  </button>

                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#3C3E41] dark:text-[#D4D4D8]">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Stack & Action Footer */}
                <div className="mt-5 pt-4 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 flex items-center justify-between gap-3">
                  <span className="text-[12px] font-medium text-[#64707D] dark:text-[#A1A1AA] truncate">
                    {project.techStack.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRequestStudentProject(project.title)}
                    className="text-[12px] font-semibold text-[#FF014F] hover:underline whitespace-nowrap shrink-0 cursor-pointer py-1"
                  >
                    Request Build
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Student Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#1E2125]/60 dark:bg-black/80 backdrop-blur-[3px]"
            onClick={() => setSelectedProject(null)}
          />

          <div className="relative z-10 w-full max-w-[1080px] max-h-[90vh] overflow-y-auto bg-[#ECF0F3] dark:bg-[#0D0D12] rounded-2xl p-6 sm:p-9 shadow-[0_24px_60px_rgba(30,33,37,0.28)] border border-white/80 dark:border-[#FF014F]/25">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close student project modal"
              className="surface-btn absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
              <div className="lg:col-span-6 space-y-5">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F] shadow-[0_6px_18px_rgba(30,33,37,0.08)]">
                  {selectedProject.specimenVariant ? (
                    <ProjectVisualSpecimen variant={selectedProject.specimenVariant} />
                  ) : selectedProject.image ? (
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#D7DDE4] dark:border-[#FF014F]/20">
                  <div>
                    <p className="text-[12px] font-medium text-[#64707D] dark:text-[#A1A1AA] flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-[#FF014F]" />
                      <span>Academic Scope</span>
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                      {selectedProject.level}
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-[#64707D] dark:text-[#A1A1AA] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#FF014F]" />
                      <span>Tech Stack</span>
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                      {selectedProject.techStack.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 pr-2 sm:pr-6">
                <div className="flex items-center gap-2 text-[13px] font-semibold">
                  <span className="text-[#FF014F]">{selectedProject.category}</span>
                  <span aria-hidden="true" className="text-[#94A0AD]">·</span>
                  <span className="text-[#64707D] dark:text-[#A1A1AA]">Student Project</span>
                </div>

                <h3
                  id="student-modal-title"
                  className="mt-2.5 text-2xl sm:text-[28px] font-extrabold leading-[1.2] tracking-tight text-[#1E2125] dark:text-[#F8FAFC]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.72] text-[#3C3E41] dark:text-[#D4D4D8]">
                  {selectedProject.overview}
                </p>

                <div className="mt-5 pt-5 border-t border-[#D7DDE4] dark:border-[#FF014F]/20 space-y-4">
                  <div>
                    <h4 className="text-[13px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      UI/UX &amp; Engineering Focus
                    </h4>
                    <p className="mt-1 text-[14px] leading-[1.68] text-[#3C3E41] dark:text-[#D4D4D8]">
                      {selectedProject.designHighlight}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[13px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      Core Application Modules
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-[14px] text-[#3C3E41] dark:text-[#D4D4D8] list-disc pl-5 marker:text-[#FF014F]">
                      {selectedProject.modules.map((mod) => (
                        <li key={mod}>{mod}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onRequestStudentProject(title);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF014F] text-white text-[13px] font-semibold hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Request Similar Student Project</span>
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
