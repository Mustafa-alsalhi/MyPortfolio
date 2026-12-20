import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { BackToTop } from './components/ui/BackToTop';
import { ToastContainer } from './components/ui/ToastContainer';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { NotFoundPage } from './sections/NotFoundPage';
import { ProjectsSection } from './sections/ProjectsSection';
import { ServicesSection } from './sections/ServicesSection';
import { SkillsSection } from './sections/SkillsSection';

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html' || pathname === '';
}

function PortfolioShell() {
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return !isHomePath(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleGoHome = useCallback(() => {
    window.history.replaceState({}, '', '/');
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      {isNotFound ? (
        <NotFoundPage onGoHome={handleGoHome} />
      ) : (
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ServicesSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>
      )}
      <Footer />
      <BackToTop />
      <ToastContainer />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <PortfolioShell />
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
