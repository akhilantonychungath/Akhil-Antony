import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { PageId } from '../App';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onAdminClick?: () => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'apps', label: 'My Apps' },
  { id: 'resume', label: 'Career Path' },
  { id: 'contact', label: 'Contact Us' },
];

export function Footer({ activePage, onNavigate, onAdminClick }: FooterProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="section-divider py-14">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 flex flex-col items-center text-center">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex flex-col items-center gap-3"
          >
            <span className="w-12 h-12 rounded-full surface-card flex items-center justify-center text-base font-extrabold text-[#FF014F] border border-white/80 dark:border-[#FF014F]/35 font-[var(--font-display)]">
              {PROFILE.monogram}
            </span>
            <span className="text-[18px] font-bold text-[#1E2125] dark:text-[#F8FAFC] font-[var(--font-display)]">
              {PROFILE.name}
            </span>
          </a>

          <nav
            aria-label="Footer navigation"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-[#64707D] dark:text-[#A1A1AA]"
          >
            {FOOTER_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className={`transition-colors py-1 whitespace-nowrap ${
                    isActive
                      ? 'text-[#FF014F] font-semibold'
                      : 'hover:text-[#FF014F]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <p className="mt-6 text-[13px] text-[#64707D] dark:text-[#A1A1AA]">
            &copy; {new Date().getFullYear()} {PROFILE.name}
            <span aria-hidden="true" className="mx-2">·</span>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF014F] transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="mx-2">·</span>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF014F] transition-colors"
            >
              {PROFILE.instagramHandle}
            </a>
            <span aria-hidden="true" className="mx-2">·</span>
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault();
                if (onAdminClick) {
                  onAdminClick();
                } else {
                  onNavigate('admin');
                }
              }}
              className={`transition-colors ${
                activePage === 'admin'
                  ? 'text-[#FF014F] font-semibold'
                  : 'hover:text-[#FF014F]'
              }`}
            >
              Admin
            </a>
          </p>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`surface-btn fixed bottom-24 right-6 z-30 w-12 h-12 rounded-full flex items-center justify-center text-[#FF014F] cursor-pointer transition-opacity duration-200 ${
          showTop ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
