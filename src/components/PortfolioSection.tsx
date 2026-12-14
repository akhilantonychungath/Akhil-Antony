import { useEffect, useState } from 'react';
import { ArrowUpRight, Heart } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolioData';
import { DesignSystemSpecimen } from './DesignSystemSpecimen';
import { PortfolioModal } from './PortfolioModal';

interface PortfolioSectionProps {
  onDiscussProject: (projectTitle: string) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Web App',
  'UI/UX',
  'Mobile App',
  'Web Design',
];

const LIKES_STORAGE_KEY = 'akhil_portfolio_liked_ids_v1';

export function PortfolioSection({ onDiscussProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(LIKES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedIds));
    } catch {
      // Ignore storage quota errors in restricted iframe modes
    }
  }, [likedIds]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const getLikeCount = (project: PortfolioProject) =>
    project.initialLikes + (likedIds.includes(project.id) ? 1 : 0);

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Centered Header + Segmented Category Filter */}
        <div className="flex flex-col items-center text-center">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            Selected Applications &amp; UI Design
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125]">
            My Works
          </h2>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-8 surface-card rounded-xl p-1.5 flex flex-wrap items-center justify-center gap-1"
          >
            {CATEGORIES.map((category) => {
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
                      ? 'bg-white text-[#FF014F] shadow-[0_2px_10px_rgba(30,33,37,0.08)]'
                      : 'text-[#3C3E41] hover:text-[#FF014F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-8">
          {filteredProjects.map((project) => {
            const isLiked = likedIds.includes(project.id);
            const likeCount = getLikeCount(project);
            const imageFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className="group surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  {/* 4:3 Clickable Media Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className="block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#DFE5EB] cursor-pointer text-left"
                  >
                    {project.isDesignSystemSpecimen ? (
                      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                        <DesignSystemSpecimen />
                      </div>
                    ) : project.image && !imageFailed ? (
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
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#DFE5EB] to-[#EDF1F5]">
                        <span className="text-sm font-semibold text-[#3C3E41]">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Clean Unboxed Metadata Row + Interactive Like */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[12px] font-semibold">
                      <span className="text-[#FF014F]">{project.category}</span>
                      <span aria-hidden="true" className="text-[#94A0AD]">·</span>
                      <span className="text-[#64707D] tabular-nums">{project.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleLike(project.id)}
                      aria-label={`${isLiked ? 'Unlike' : 'Like'} ${project.title}`}
                      aria-pressed={isLiked}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer min-h-[36px] ${
                        isLiked
                          ? 'text-[#FF014F] bg-white/80'
                          : 'text-[#64707D] hover:text-[#FF014F]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      <span className="tabular-nums">{likeCount}</span>
                    </button>
                  </div>

                  {/* Card Title & Short Description */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-2.5 text-left w-full cursor-pointer"
                  >
                    <h3 className="text-[19px] font-bold leading-[1.35] text-[#1E2125] group-hover:text-[#FF014F] transition-colors duration-150 inline">
                      {project.title}
                      <ArrowUpRight className="inline-block w-4 h-4 ml-1.5 -mt-0.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                    </h3>
                  </button>

                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#3C3E41]">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Quiet Outcome Line */}
                <p className="mt-4 pt-3.5 border-t border-[#DCE1E7] text-[13px] text-[#64707D]">
                  {project.impactMetric}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Lightbox Modal */}
      <PortfolioModal
        project={selectedProject}
        likes={selectedProject ? getLikeCount(selectedProject) : 0}
        isLiked={selectedProject ? likedIds.includes(selectedProject.id) : false}
        onClose={() => setSelectedProject(null)}
        onToggleLike={toggleLike}
        onDiscussProject={(title) => {
          setSelectedProject(null);
          onDiscussProject(title);
        }}
      />
    </section>
  );
}
