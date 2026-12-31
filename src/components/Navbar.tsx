import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  Download,
  FolderKanban,
  Globe,
  Layers,
  Loader2,
  Menu,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import type { PageId, ThemeMode } from '../App';
import {
  MY_APP_CATEGORIES,
  MY_APPS,
  PROFILE,
  type MyAppCategoryId,
} from '../data/portfolioData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  activePage: PageId;
  activeAppCategory: 'all' | MyAppCategoryId;
  onNavigate: (page: PageId) => void;
  onSelectAppCategory: (category: 'all' | MyAppCategoryId) => void;
  onHireClick: () => void;
  onAdminClick: () => void;
  isAdminLoggedIn: boolean;
  isAdminChecking: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const APP_SUBMENU_ICONS: Record<MyAppCategoryId, typeof FolderKanban> = {
  'my-projects': FolderKanban,
  portfolio: Globe,
  commercial: Briefcase,
  erp: Layers,
};

const APP_SUBMENU_HINTS: Record<MyAppCategoryId, string> = {
  'my-projects': 'Personal builds & Veg Farm',
  portfolio: 'Branding & showcase sites',
  commercial: 'Business web applications',
  erp: 'Workflow & operations systems',
};

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Hello!' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'apps', label: 'My Apps' },
  { id: 'resume', label: 'Career Path' },
  { id: 'contact', label: 'Contact Us' },
];

export function Navbar({
  activePage,
  activeAppCategory,
  onNavigate,
  onSelectAppCategory,
  onHireClick,
  onAdminClick,
  isAdminLoggedIn,
  isAdminChecking,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);
  const [mobileAppsOpen, setMobileAppsOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const appsDropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const isDark = theme === 'dark';

  const visibleLinks = isAdminLoggedIn
    ? [...NAV_LINKS, { id: 'admin' as PageId, label: 'Leads' }]
    : NAV_LINKS;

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

  useEffect(() => {
    if (!appsMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAppsMenuOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        appsDropdownRef.current &&
        !appsDropdownRef.current.contains(e.target as Node)
      ) {
        setAppsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [appsMenuOpen]);

  useEffect(() => {
    if (activePage === 'apps') {
      setMobileAppsOpen(true);
    }
  }, [activePage]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const openAppsDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAppsMenuOpen(true);
  };

  const scheduleCloseAppsDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setAppsMenuOpen(false);
    }, 140);
  };

  const handleLinkClick = (id: PageId) => {
    setMobileOpen(false);
    setAppsMenuOpen(false);
    if (id === 'apps') {
      onSelectAppCategory('all');
      return;
    }
    onNavigate(id);
  };

  const handleAppCategorySelect = (category: 'all' | MyAppCategoryId) => {
    setMobileOpen(false);
    setAppsMenuOpen(false);
    onSelectAppCategory(category);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#ECF0F3]/95 dark:bg-[#08080B]/95 backdrop-blur-md border-b border-[#DCE1E7] dark:border-[#FF014F]/20 shadow-[0_6px_20px_rgba(30,33,37,0.05)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.65)]'
            : 'bg-[#ECF0F3]/90 dark:bg-[#08080B]/90 backdrop-blur-sm border-b border-[#DCE1E7]/80 dark:border-[#FF014F]/15'
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 h-[76px] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element Brand Lockup with Circular Designer Portrait */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center gap-3 text-[16px] font-extrabold tracking-[0.04em] text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap shrink-0"
          >
            <span className="w-11 h-11 rounded-full overflow-hidden border-2 border-white dark:border-[#FF014F]/50 shadow-[0_3px_10px_rgba(30,33,37,0.12)] dark:shadow-[0_3px_14px_rgba(255,1,79,0.22)] bg-[#DCE3EA] dark:bg-[#16161F] flex items-center justify-center shrink-0">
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
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium tracking-[0.04em] text-[#3C3E41] dark:text-[#D4D4D8]"
          >
            {visibleLinks.map((link) => {
              const isActive = activePage === link.id;
              if (link.id === 'apps') {
                return (
                  <div
                    key={link.id}
                    ref={appsDropdownRef}
                    className="relative"
                    onMouseEnter={openAppsDropdown}
                    onMouseLeave={scheduleCloseAppsDropdown}
                  >
                    <div className="inline-flex items-center gap-0.5">
                      <a
                        href="#apps"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick('apps');
                        }}
                        className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FF014F] ${
                          isActive
                            ? 'text-[#FF014F] font-semibold'
                            : 'text-[#3C3E41] dark:text-[#D4D4D8]'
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
                      <button
                        type="button"
                        aria-label="Toggle My Apps submenu"
                        aria-expanded={appsMenuOpen}
                        aria-haspopup="menu"
                        onClick={() => setAppsMenuOpen((prev) => !prev)}
                        className={`p-1 rounded transition-colors cursor-pointer hover:text-[#FF014F] ${
                          isActive || appsMenuOpen
                            ? 'text-[#FF014F]'
                            : 'text-[#64707D] dark:text-[#A1A1AA]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            appsMenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {appsMenuOpen && (
                      <div
                        role="menu"
                        aria-label="My Apps submenu"
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[272px] z-50"
                      >
                        <div className="rounded-xl bg-[#ECF0F3] dark:bg-[#111118] border border-white/80 dark:border-[#FF014F]/25 shadow-[0_18px_40px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.75)] p-2">
                          {MY_APP_CATEGORIES.map((category) => {
                            const Icon = APP_SUBMENU_ICONS[category.id];
                            const count = MY_APPS.filter(
                              (app) => app.categoryId === category.id,
                            ).length;
                            const isSubActive =
                              activePage === 'apps' &&
                              activeAppCategory === category.id;

                            return (
                              <button
                                key={category.id}
                                type="button"
                                role="menuitem"
                                onClick={() =>
                                  handleAppCategorySelect(category.id)
                                }
                                className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                                  isSubActive
                                    ? 'bg-white dark:bg-[#1A1A24] text-[#FF014F]'
                                    : 'text-[#1E2125] dark:text-[#F8FAFC] hover:bg-white/80 dark:hover:bg-[#1A1A24]'
                                }`}
                              >
                                <span
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                    isSubActive
                                      ? 'bg-[#FF014F] text-white'
                                      : 'bg-[#DFE5EB] dark:bg-[#1E1E2B] text-[#FF014F]'
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="flex items-center justify-between gap-2 text-[13.5px] font-semibold">
                                    <span>{category.title}</span>
                                    {count > 0 && (
                                      <span className="text-[11px] font-bold text-[#FF014F] tabular-nums">
                                        {count}
                                      </span>
                                    )}
                                  </span>
                                  <span className="block text-[11.5px] font-normal text-[#64707D] dark:text-[#A1A1AA] mt-0.5">
                                    {APP_SUBMENU_HINTS[category.id]}
                                  </span>
                                </span>
                              </button>
                            );
                          })}

                          <div className="mt-1.5 pt-1.5 border-t border-[#DCE1E7] dark:border-[#FF014F]/20">
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => handleAppCategorySelect('all')}
                              className="w-full px-3 py-2 rounded-lg text-left text-[12.5px] font-semibold text-[#FF014F] hover:bg-white/80 dark:hover:bg-[#1A1A24] transition-colors cursor-pointer"
                            >
                              View All Categories
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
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
                    isActive
                      ? 'text-[#FF014F] font-semibold'
                      : 'text-[#3C3E41] dark:text-[#D4D4D8]'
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

          {/* Zone 3: Quick Theme Toggle, WhatsApp, Call & Email / Contact Page Action */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light Theme' : 'Dark Theme'}
              onClick={onToggleTheme}
              className={`relative inline-flex items-center w-[58px] sm:w-[62px] h-[34px] rounded-full p-1 transition-all duration-200 cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-[#12121A] border border-[#FF014F]/45 shadow-[0_4px_14px_rgba(255,1,79,0.2)]'
                  : 'surface-card border border-white/70'
              }`}
            >
              <span className="w-full flex items-center justify-between px-1.5 pointer-events-none">
                <Sun
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 transition-colors duration-200 ${
                    isDark ? 'text-[#71717A]' : 'text-[#F59E0B]'
                  }`}
                />
                <Moon
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 transition-colors duration-200 ${
                    isDark ? 'text-[#FF4D88]' : 'text-[#64707D]'
                  }`}
                />
              </span>
              <span
                aria-hidden="true"
                className={`absolute top-1 left-1 w-[24px] sm:w-[26px] h-[24px] sm:h-[26px] rounded-full flex items-center justify-center transition-transform duration-200 shadow-sm ${
                  isDark
                    ? 'translate-x-[24px] sm:translate-x-[28px] bg-[#FF014F] text-white shadow-[0_2px_10px_rgba(255,1,79,0.45)]'
                    : 'translate-x-0 bg-white text-[#F59E0B]'
                }`}
              >
                {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </span>
            </button>
            <a
              href={PROFILE.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              title={`WhatsApp (${PROFILE.phone})`}
              aria-label={`Chat on WhatsApp ${PROFILE.phone}`}
              className="surface-btn w-9 h-9 sm:w-[42px] sm:h-[42px] rounded-lg flex items-center justify-center text-[#16A34A] dark:text-[#22C55E] hover:text-white shrink-0"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              title={`Call ${PROFILE.phone}`}
              aria-label={`Call ${PROFILE.phone}`}
              className="surface-btn w-9 h-9 sm:w-[42px] sm:h-[42px] rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] shrink-0"
            >
              <Phone className="w-[17px] h-[17px]" />
            </a>
            <button
              type="button"
              onClick={onAdminClick}
              disabled={isAdminChecking}
              title={isAdminLoggedIn ? 'Open Dashboard' : 'Sign in'}
              aria-label={isAdminLoggedIn ? 'Open Dashboard' : 'Sign in'}
              aria-current={activePage === 'admin' ? 'page' : undefined}
              className={`w-9 h-9 sm:w-[42px] sm:h-[42px] rounded-lg inline-flex items-center justify-center transition-all duration-150 shrink-0 cursor-pointer ${
                activePage === 'admin'
                  ? 'bg-[#FF014F] text-white shadow-[4px_8px_18px_rgba(255,1,79,0.25)]'
                  : 'surface-btn text-[#1E2125] dark:text-[#F8FAFC]'
              }`}
            >
              {isAdminChecking ? (
                <Loader2 className="w-[18px] h-[18px] animate-spin" />
              ) : (
                <ShieldCheck
                  className={`w-[18px] h-[18px] ${
                    activePage === 'admin'
                      ? 'text-white'
                      : isAdminLoggedIn
                        ? 'text-[#16A34A] dark:text-[#22C55E]'
                        : 'text-[#FF014F]'
                  }`}
                />
              )}
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download="Akhil_Antony_Resume.pdf"
              title="Download Resume (PDF)"
              aria-label="Download Resume"
              className="surface-btn h-9 sm:h-[42px] px-2.5 sm:px-3.5 rounded-lg inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] hover:text-[#FF014F] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 text-[#FF014F] shrink-0" />
              <span className="hidden sm:inline">Resume</span>
            </a>
            <button
              type="button"
              onClick={onHireClick}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${
                activePage === 'contact'
                  ? 'bg-[#FF014F] text-white shadow-[4px_8px_18px_rgba(255,1,79,0.25)]'
                  : 'bg-white dark:bg-[#14141C] hover:bg-[#FF014F] text-[#FF014F] dark:text-[#FF4D88] hover:text-white dark:border dark:border-[#FF014F]/35 shadow-[5px_5px_15px_#d1d9e6,-5px_-5px_15px_#ffffff] dark:shadow-[0_6px_18px_rgba(255,1,79,0.16)] hover:shadow-[4px_8px_18px_rgba(255,1,79,0.25)]'
              }`}
            >
              <span className="hidden 2xl:inline">{PROFILE.email}</span>
              <span className="2xl:hidden">Hire Me</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden surface-btn w-10 h-10 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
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
            className="fixed inset-0 bg-[#1E2125]/45 dark:bg-black/75 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[300px] max-w-[85vw] h-full bg-[#ECF0F3] dark:bg-[#0D0D12] dark:border-l dark:border-[#FF014F]/20 p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#DCE1E7] dark:border-[#FF014F]/20">
                <span className="text-base font-bold text-[#1E2125] dark:text-[#F8FAFC]">{PROFILE.name}</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="surface-btn w-11 h-11 rounded-lg flex items-center justify-center text-[#FF014F] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
                {PROFILE.availability}
              </p>
              <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile links">
                {visibleLinks.map((link) => {
                  const isActive = activePage === link.id;
                  if (link.id === 'apps') {
                    return (
                      <div key={link.id} className="space-y-1">
                        <div
                          className={`rounded-lg flex items-center justify-between transition-colors ${
                            isActive
                              ? 'surface-card text-[#FF014F] font-semibold'
                              : 'text-[#3C3E41] dark:text-[#D4D4D8]'
                          }`}
                        >
                          <a
                            href="#apps"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick('apps');
                            }}
                            className="flex-1 px-4 py-3 text-[15px] font-medium min-h-[44px] flex items-center hover:text-[#FF014F]"
                          >
                            {link.label}
                          </a>
                          <button
                            type="button"
                            aria-label="Expand My Apps submenu"
                            aria-expanded={mobileAppsOpen}
                            onClick={() => setMobileAppsOpen((prev) => !prev)}
                            className="px-3.5 py-3 min-h-[44px] flex items-center justify-center cursor-pointer hover:text-[#FF014F]"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-150 ${
                                mobileAppsOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {mobileAppsOpen && (
                          <div className="ml-3 pl-3 border-l-2 border-[#DCE1E7] dark:border-[#FF014F]/25 flex flex-col gap-1 py-1">
                            {MY_APP_CATEGORIES.map((category) => {
                              const isSubActive =
                                activePage === 'apps' &&
                                activeAppCategory === category.id;
                              return (
                                <button
                                  key={category.id}
                                  type="button"
                                  onClick={() =>
                                    handleAppCategorySelect(category.id)
                                  }
                                  className={`px-3 py-2 rounded-lg text-left text-[13.5px] font-medium transition-colors cursor-pointer min-h-[38px] ${
                                    isSubActive
                                      ? 'text-[#FF014F] font-semibold bg-white/70 dark:bg-[#161622]'
                                      : 'text-[#64707D] dark:text-[#A1A1AA] hover:text-[#FF014F]'
                                  }`}
                                >
                                  {category.title}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }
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
                          : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:text-[#FF014F]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
            </div>
            <div className="space-y-2.5">
              <a
                href={PROFILE.resumePdfUrl}
                download="Akhil_Antony_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="surface-btn w-full py-3 px-4 rounded-lg text-sm font-semibold text-[#1E2125] dark:text-[#F8FAFC] inline-flex items-center justify-center gap-2 min-h-[46px]"
              >
                <Download className="w-4 h-4 text-[#FF014F]" />
                <span>Download Resume</span>
              </a>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onAdminClick();
                  }}
                  disabled={isAdminChecking}
                  title={isAdminLoggedIn ? 'Open Dashboard' : 'Sign in'}
                  aria-label={isAdminLoggedIn ? 'Open Dashboard' : 'Sign in'}
                  className="surface-btn w-12 h-12 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {isAdminChecking ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <ShieldCheck
                      className={`w-5 h-5 ${
                        isAdminLoggedIn
                          ? 'text-[#16A34A] dark:text-[#22C55E]'
                          : 'text-[#FF014F]'
                      }`}
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onHireClick();
                  }}
                  className="flex-1 py-3.5 px-5 rounded-lg bg-[#FF014F] text-white text-sm font-semibold hover:bg-[#D90042] transition-colors cursor-pointer min-h-[48px]"
                >
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
