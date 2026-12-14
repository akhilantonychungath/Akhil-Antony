import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ResumeSection } from './components/ResumeSection';
import { ServicesSection } from './components/ServicesSection';
import { StudentProjectsSection } from './components/StudentProjectsSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'works'
  | 'students'
  | 'resume'
  | 'contact';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'works',
  'students',
  'resume',
  'contact',
];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'portfolio') return 'works';
  if (raw === 'student-projects') return 'students';
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToPage = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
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
    <div className="min-h-screen flex flex-col bg-[#ECF0F3] text-[#3C3E41]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateToPage}
        onHireClick={() => navigateToContact('New Project Inquiry')}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              onContactClick={() => navigateToContact('New Project Inquiry')}
              onPortfolioClick={() => navigateToPage('works')}
              onResumeClick={() => navigateToPage('resume')}
            />
            <TestimonialsSection />
          </>
        )}

        {activePage === 'about' && (
          <>
            <AboutSection
              onContactClick={() => navigateToContact('Hello from your Portfolio')}
            />
            <TestimonialsSection />
          </>
        )}

        {activePage === 'services' && (
          <ServicesSection
            onSelectService={(serviceTitle) =>
              navigateToContact(`Service Inquiry: ${serviceTitle}`)
            }
            onNavigatePage={(page) => navigateToPage(page)}
          />
        )}

        {activePage === 'works' && (
          <PortfolioSection
            onDiscussProject={(projectTitle) =>
              navigateToContact(`Similar Project Inquiry: ${projectTitle}`)
            }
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
      </main>

      <Footer activePage={activePage} onNavigate={navigateToPage} />
    </div>
  );
}
