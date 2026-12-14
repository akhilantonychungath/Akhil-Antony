import { useEffect, useState } from 'react';
import { ArrowUpRight, Heart, MessageSquare, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { DesignSystemSpecimen } from './DesignSystemSpecimen';

interface PortfolioModalProps {
  project: PortfolioProject | null;
  likes: number;
  isLiked: boolean;
  onClose: () => void;
  onToggleLike: (id: string) => void;
  onDiscussProject: (projectTitle: string) => void;
}

export function PortfolioModal({
  project,
  likes,
  isLiked,
  onClose,
  onToggleLike,
  onDiscussProject,
}: PortfolioModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
    >
      {/* Scrim Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E2125]/60 backdrop-blur-[3px]"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-[1180px] max-h-[90vh] overflow-y-auto bg-[#ECF0F3] rounded-2xl p-6 sm:p-9 shadow-[0_24px_60px_rgba(30,33,37,0.28)] border border-white/80">
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study modal"
          className="surface-btn absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center text-[#1E2125] cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          {/* Left Column: Visual Showcase + Key Facts */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#DFE5EB] shadow-[0_6px_18px_rgba(30,33,37,0.08)]">
              {project.isDesignSystemSpecimen ? (
                <DesignSystemSpecimen />
              ) : project.image && !imgError ? (
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#E2E8EC]">
                  <span className="text-sm font-semibold text-[#3C3E41]">
                    {project.title}
                  </span>
                </div>
              )}
            </div>

            {/* Structured Project Specs */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-[#D7DDE4]">
              <div>
                <dt className="text-[12px] font-medium text-[#64707D]">Client</dt>
                <dd className="mt-0.5 text-[14px] font-semibold text-[#1E2125]">
                  {project.client}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#64707D]">Timeline</dt>
                <dd className="mt-0.5 text-[14px] font-semibold text-[#1E2125] tabular-nums">
                  {project.duration} · {project.year}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#64707D]">Role</dt>
                <dd className="mt-0.5 text-[14px] font-semibold text-[#1E2125]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-[#64707D]">Measured Outcome</dt>
                <dd className="mt-0.5 text-[14px] font-semibold text-[#FF014F]">
                  {project.impactMetric}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Narrative & Actions */}
          <div className="lg:col-span-6 pr-2 sm:pr-6">
            <div className="flex items-center gap-2 text-[13px] font-semibold">
              <span className="text-[#FF014F]">{project.category}</span>
              <span aria-hidden="true" className="text-[#94A0AD]">·</span>
              <span className="text-[#64707D] tabular-nums">{project.year}</span>
            </div>

            <h3
              id="portfolio-modal-title"
              className="mt-2.5 text-2xl sm:text-[28px] font-extrabold leading-[1.2] tracking-tight text-[#1E2125]"
            >
              {project.title}
            </h3>

            <p className="mt-4 text-[15px] leading-[1.72] text-[#3C3E41]">
              {project.summary}
            </p>

            <div className="mt-6 space-y-4 pt-5 border-t border-[#D7DDE4]">
              <div>
                <h4 className="text-[13px] font-bold text-[#1E2125]">The Challenge</h4>
                <p className="mt-1 text-[14px] leading-[1.68] text-[#3C3E41]">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-[#1E2125]">The Approach</h4>
                <p className="mt-1 text-[14px] leading-[1.68] text-[#3C3E41]">
                  {project.solution}
                </p>
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-[#1E2125]">Deliverables</h4>
                <p className="mt-1 text-[13px] text-[#64707D]">
                  {project.deliverables.join(' · ')}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onToggleLike(project.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-[13px] font-semibold cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] transition-colors ${
                  isLiked
                    ? 'bg-[#FF014F] text-white'
                    : 'surface-btn text-[#1E2125]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span className="tabular-nums">
                  {isLiked ? 'Liked' : 'Like Project'} ({likes})
                </span>
              </button>

              <button
                type="button"
                onClick={() => onDiscussProject(project.title)}
                className="surface-btn inline-flex items-center gap-2 px-5 py-3 rounded-lg text-[13px] font-semibold text-[#1E2125] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuss Similar Project</span>
              </button>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-[13px] font-semibold text-[#FF014F] hover:underline whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>View Showcase</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
