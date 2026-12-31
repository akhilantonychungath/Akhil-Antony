import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { AboutSection } from './components/AboutSection';
import { AdminAuthModal } from './components/AdminAuthModal';
import { AdminSection } from './components/AdminSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GoldenWaveStar } from './components/GoldenWaveStar';
import { HeroSection } from './components/HeroSection';
import { HomeCtaSection } from './components/HomeCtaSection';
import { HomeExperienceSection } from './components/HomeExperienceSection';
import { HomeServicesSection } from './components/HomeServicesSection';
import { HomeWhyMeSection } from './components/HomeWhyMeSection';
import { HomeWorkflowSection } from './components/HomeWorkflowSection';
import { MyAppsSection } from './components/MyAppsSection';
import { Navbar } from './components/Navbar';
import { NotFoundSection } from './components/NotFoundSection';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import { ResumeSection } from './components/ResumeSection';
import { ServicesSection } from './components/ServicesSection';
import { StudentProjectsSection } from './components/StudentProjectsSection';
import {
  auth,
  googleProvider,
  isAuthorizedAdminUser,
  isFirebaseConfigured,
} from './lib/firebase';
import { applyPageSeo } from './seo/pageSeo';
import { recordLoginAttempt } from './services/loginAttemptsService';
import type { MyAppCategoryId } from './data/portfolioData';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'apps'
  | 'students'
  | 'resume'
  | 'contact'
  | 'admin'
  | 'not-found';

const VALID_PAGES: Exclude<PageId, 'not-found'>[] = [
  'home',
  'about',
  'services',
  'apps',
  'students',
  'resume',
  'contact',
  'admin',
];

function resolveAlias(raw: string): PageId | null {
  if (!raw || raw === 'home') return 'home';
  if (raw === 'my-apps') return 'apps';
  if (raw === 'student-projects') return 'students';
  if (raw === 'career-path') return 'resume';
  if (raw === 'leads') return 'admin';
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
  const [selectedAppCategory, setSelectedAppCategory] = useState<
    'all' | MyAppCategoryId
  >('all');
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [adminAuthLoading, setAdminAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [adminAuthError, setAdminAuthError] = useState('');
  const [isAdminSigningIn, setIsAdminSigningIn] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  const isAdminLoggedIn =
    isFirebaseConfigured && isAuthorizedAdminUser(adminUser);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAdminAuthLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setAdminUser(nextUser);
      setAdminAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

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

  const navigateToAppCategory = (category: 'all' | MyAppCategoryId) => {
    setSelectedAppCategory(category);
    navigateToPage('apps');
  };

  const handleAdminGoogleSignIn = async () => {
    setAdminAuthError('');
    setIsAdminSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        try {
          await recordLoginAttempt(result.user);
        } catch {
          // Structured error already logged; do not block sign-in flow
        }
      }
      if (isAuthorizedAdminUser(result.user)) {
        setShowAdminModal(false);
        navigateToPage('admin');
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to sign in with Google.';
      if (msg.includes('popup-closed-by-user') || msg.includes('cancelled-popup-request')) {
        setAdminAuthError(
          'Google sign-in popup was closed. Click "Sign in with Google" to try again.',
        );
      } else if (msg.includes('popup-blocked')) {
        setAdminAuthError(
          'Your browser blocked the Google sign-in popup. Please allow popups and try again.',
        );
      } else if (msg.includes('unauthorized-domain')) {
        setAdminAuthError(
          'This domain is not authorized in Firebase Auth. Please authorize this domain in Firebase Console.',
        );
      } else {
        setAdminAuthError(msg);
      }
    } finally {
      setIsAdminSigningIn(false);
    }
  };

  const handleAdminButtonClick = () => {
    if (isAdminLoggedIn) {
      navigateToPage('admin');
      return;
    }
    setAdminAuthError('');
    setShowAdminModal(true);
  };

  const handleAdminSignOut = async () => {
    if (auth && adminUser) {
      await signOut(auth);
    }
    setAdminAuthError('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ECF0F3] dark:bg-[#08080B] text-[#3C3E41] dark:text-[#D4D4D8] transition-colors duration-200">
      <GoldenWaveStar theme={theme} />
      <Navbar
        activePage={activePage}
        activeAppCategory={selectedAppCategory}
        onNavigate={navigateToPage}
        onSelectAppCategory={navigateToAppCategory}
        onHireClick={() => navigateToContact('New Project Inquiry')}
        onAdminClick={handleAdminButtonClick}
        isAdminLoggedIn={isAdminLoggedIn}
        isAdminChecking={isAdminSigningIn}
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
            <HomeWorkflowSection
              onStartProject={() =>
                navigateToContact('New Project Inquiry — Idea Discussion')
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

        {activePage === 'apps' && (
          <MyAppsSection
            activeCategory={selectedAppCategory}
            onCategoryChange={setSelectedAppCategory}
            onInquireApp={(subject) => navigateToContact(subject)}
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

        {activePage === 'admin' && (
          <AdminSection
            onBackHome={() => navigateToPage('home')}
            user={adminUser}
            authLoading={adminAuthLoading}
            authError={adminAuthError}
            isSigningIn={isAdminSigningIn}
            onGoogleSignIn={() => void handleAdminGoogleSignIn()}
            onSignOut={() => void handleAdminSignOut()}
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

      <Footer
        activePage={activePage}
        onNavigate={navigateToPage}
        onAdminClick={handleAdminButtonClick}
      />
      <AdminAuthModal
        isOpen={showAdminModal}
        user={adminUser}
        authError={adminAuthError}
        isSigningIn={isAdminSigningIn}
        onClose={() => {
          setShowAdminModal(false);
          setAdminAuthError('');
        }}
        onGoogleSignIn={() => void handleAdminGoogleSignIn()}
        onSignOut={() => void handleAdminSignOut()}
      />
      {activePage !== 'admin' && (
        <PortfolioChatbot
          onOpenContactPage={(subject) =>
            navigateToContact(subject || 'Chatbot Inquiry')
          }
        />
      )}
    </div>
  );
}
