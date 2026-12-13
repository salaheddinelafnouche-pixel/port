import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useScrollEffects } from './hooks/useScrollEffects';

import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { ResumePage } from './pages/ResumePage';
import { YouScentPage } from './pages/YouScentPage';
import { YouScentSaaSPage } from './pages/YouScentSaaSPage';
import { Tech4UPage } from './pages/Tech4UPage';
import { HikingModePage } from './pages/HikingModePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { elementIdFromHash } from './lib/scrollTarget';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const id = elementIdFromHash(hash);
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }

    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const tryScroll = () => {
      if (cancelled) return;
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      // Target may mount after route paint (lazy sections / case-study shells).
      if (attempts < 12) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 50);
        return;
      }
      window.scrollTo(0, 0);
    };

    tryScroll();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}

export const App: React.FC = () => {
  const { pathname } = useLocation();
  useScrollEffects();

  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const isStandaloneCaseStudy =
    path === '/youscent' ||
    path === '/youscent-saas' ||
    path === '/tech4u' ||
    path === '/hiking-mode';
  const isResume = path === '/resume';

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <ScrollToTop />
      {!isStandaloneCaseStudy && !isResume && <Header />}
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/youscent" element={<YouScentPage />} />
        <Route path="/youscent-saas" element={<YouScentSaaSPage />} />
        <Route path="/tech4u" element={<Tech4UPage />} />
        <Route path="/hiking-mode" element={<HikingModePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {!isStandaloneCaseStudy && !isResume && <Footer />}
    </>
  );
};
export default App;
