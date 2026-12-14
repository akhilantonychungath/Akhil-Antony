import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GoldenWaveStar } from './components/GoldenWaveStar';
import { HeroSection } from './components/HeroSection';
import { HomeCtaSection } from './components/HomeCtaSection';
import { HomeExperienceSection } from './components/HomeExperienceSection';
import { HomeServicesSection } from './components/HomeServicesSection';
import { HomeWhyMeSection } from './components/HomeWhyMeSection';
import { Navbar } from './components/Navbar';
import { NotFoundSection } from './components/NotFoundSection';
import { ResumeSection } from './components/ResumeSection';
import { ServicesSection } from './components/ServicesSection';
import { StudentProjectsSection } from './components/StudentProjectsSection';
import { applyPageSeo } from './seo/pageSeo';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'students'
  | 'resume'
  | 'contact'
  | 'not-found';

const VALID_PAGES: Exclude<PageId, 'not-found'>[] = [
  'home',
  'about',
  'services',
  'students',
  'resume',
  'contact',
];

function resolveAlias(raw: string): PageId | null {
  if (!raw || raw === 'home') return 'home';
  if (raw === 'student-projects') return 'students';
  if (raw === 'career-path') return 'resume';
  if (VALID_PAGES.includes(raw as Exclude<PageId, 'not-found'>)) {
    return raw as PageId;
  }
  return null;
}

function getPageFromLocation(): PageId {
  if (typeof window === 'undefined') return 'home';

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();

  if (pathname !== '/' && pathname !== '/index.html') {
    const pathSlug = pathname.replace(/^\/+/, '').toLowerCase();
    const resolvedPath = resolveAlias(pathSlug);
    if (!resolvedPath) return 'not-found';
    if (!rawHash) return resolvedPath;
    return resolveAlias(rawHash) ?? 'not-found';
  }

  if (!rawHash) return 'home';
  return resolveAlias(rawHash) ?? 'not-found';
}

export type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    return localStorage.getItem('akhil-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromLocation());
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('akhil-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    applyPageSeo(activePage);
  }, [activePage]);

  useEffect(() => {
    const onRouteChange = () => {
      setActivePage(getPageFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const navigateToPage = (page: PageId) => {
    if (page === 'not-found') {
      setActivePage('not-found');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    const nextUrl = `/${nextHash}`;
    if (
      window.location.pathname !== '/' ||
      window.location.hash !== nextHash
    ) {
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToContact = (subject = '') => {
    if (subject) {
      setPrefilledSubject(subject);
    }
    setContactFocusTrigger((n) => n + 1);
    navigateToPage('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ECF0F3] dark:bg-[#08080B] text-[#3C3E41] dark:text-[#D4D4D8] transition-colors duration-200">
      <GoldenWaveStar theme={theme} />
      <Navbar
        activePage={activePage}
        onNavigate={navigateToPage}
        onHireClick={() => navigateToContact('New Project Inquiry')}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              onContactClick={(subject) =>
                navigateToContact(subject ?? 'New Project Inquiry')
              }
              onServicesClick={() => navigateToPage('services')}
              onResumeClick={() => navigateToPage('resume')}
            />
            <HomeServicesSection
              onServicesClick={() => navigateToPage('services')}
              onSelectService={(serviceTitle) =>
                navigateToContact(`Service Inquiry: ${serviceTitle}`)
              }
            />
            <HomeExperienceSection
              onResumeClick={() => navigateToPage('resume')}
            />
            <HomeCtaSection
              onContactClick={() => navigateToContact('New Project Inquiry')}
              onServicesClick={() => navigateToPage('services')}
            />
            <HomeWhyMeSection />
            <ContactSection
              prefilledSubject={prefilledSubject}
              focusTrigger={contactFocusTrigger}
            />
          </>
        )}

        {activePage === 'about' && (
          <AboutSection
            onContactClick={() => navigateToContact('Hello from your Portfolio')}
          />
        )}

        {activePage === 'services' && (
          <ServicesSection
            onSelectService={(serviceTitle) =>
              navigateToContact(`Service Inquiry: ${serviceTitle}`)
            }
            onNavigatePage={(page) => navigateToPage(page)}
          />
        )}

        {activePage === 'students' && (
          <StudentProjectsSection
            onRequestStudentProject={(projectTitle) =>
              navigateToContact(`Student Project Inquiry: ${projectTitle}`)
            }
          />
        )}

        {activePage === 'resume' && <ResumeSection />}

        {activePage === 'contact' && (
          <ContactSection
            prefilledSubject={prefilledSubject}
            focusTrigger={contactFocusTrigger}
          />
        )}

        {activePage === 'not-found' && (
          <NotFoundSection
            onHomeClick={() => navigateToPage('home')}
            onServicesClick={() => navigateToPage('services')}
            onContactClick={() => navigateToContact('New Project Inquiry')}
          />
        )}
      </main>

      <Footer activePage={activePage} onNavigate={navigateToPage} />
    </div>
  );
}
