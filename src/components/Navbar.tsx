import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../App';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onHireClick: () => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Hello' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'works', label: 'Works' },
  { id: 'students', label: 'Students' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact Us' },
];

export function Navbar({ activePage, onNavigate, onHireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#ECF0F3]/95 backdrop-blur-md border-b border-[#DCE1E7] shadow-[0_6px_20px_rgba(30,33,37,0.05)]'
            : 'bg-[#ECF0F3]/90 backdrop-blur-sm border-b border-[#DCE1E7]/80'
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 h-[76px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Lockup with Circular Designer Portrait */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center gap-3 text-[16px] font-extrabold tracking-[0.04em] text-[#1E2125] whitespace-nowrap shrink-0"
          >
            <span className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-[0_3px_10px_rgba(30,33,37,0.12)] bg-[#DCE3EA] flex items-center justify-center shrink-0">
              {!avatarError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.name}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="w-full h-full object-cover object-top scale-[1.85] origin-top"
                />
              ) : (
                <span className="text-xs font-extrabold text-[#FF014F]">
                  {PROFILE.monogram}
                </span>
              )}
            </span>
            <span className="font-[var(--font-display)]">{PROFILE.name}</span>
          </a>

          {/* Zone 2: Single-Line Editorial Page Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium tracking-[0.04em] text-[#3C3E41]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FF014F] ${
                    isActive ? 'text-[#FF014F] font-semibold' : 'text-[#3C3E41]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#FF014F] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single White Soft-Elevated Email / Contact Page Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onHireClick}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${
                activePage === 'contact'
                  ? 'bg-[#FF014F] text-white shadow-[4px_8px_18px_rgba(255,1,79,0.25)]'
                  : 'bg-white hover:bg-[#FF014F] text-[#FF014F] hover:text-white shadow-[5px_5px_15px_#d1d9e6,-5px_-5px_15px_#ffffff] hover:shadow-[4px_8px_18px_rgba(255,1,79,0.25)]'
              }`}
            >
              <span className="hidden xl:inline">{PROFILE.email}</span>
              <span className="xl:hidden">Hire Me</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden surface-btn w-11 h-11 rounded-lg flex items-center justify-center text-[#1E2125] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#1E2125]/45 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[300px] max-w-[85vw] h-full bg-[#ECF0F3] p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#DCE1E7]">
                <span className="text-base font-bold text-[#1E2125]">{PROFILE.name}</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="surface-btn w-11 h-11 rounded-lg flex items-center justify-center text-[#FF014F] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#64707D]">
                {PROFILE.availability}
              </p>
              <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile links">
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.id);
                      }}
                      className={`px-4 py-3 rounded-lg text-[15px] font-medium transition-colors min-h-[44px] flex items-center ${
                        isActive
                          ? 'surface-card text-[#FF014F] font-semibold'
                          : 'text-[#3C3E41] hover:text-[#FF014F]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onHireClick();
              }}
              className="w-full py-3.5 px-5 rounded-lg bg-[#FF014F] text-white text-sm font-semibold hover:bg-[#D90042] transition-colors cursor-pointer min-h-[44px]"
            >
              Contact Me
            </button>
          </div>
        </div>
      )}
    </>
  );
}
