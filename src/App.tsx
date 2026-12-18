import { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import { useAppStore } from './store/useAppStore.ts';
import { BackgroundVideo } from './components/BackgroundVideo.tsx';
import { Preloader } from './components/Preloader.tsx';
import { CustomCursor } from './components/CustomCursor.tsx';
import { ScrollProgress } from './components/ScrollProgress.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { CaseStudyModal } from './components/CaseStudyModal.tsx';
import { ProjectModal } from './components/ProjectModal.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { WorkPage } from './pages/WorkPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { PricingPage } from './pages/PricingPage.tsx';
import { ProcessPage } from './pages/ProcessPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const isPaused = useAppStore((s) => s.isPaused);
  const modalOpen = useAppStore(
    (s) => s.selectedProject !== null || s.inquiryOpen,
  );
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);
  const syncTheme = useAppStore((s) => s.syncThemeFromSystemOrStorage);
  const lenisRef = useRef<Lenis | null>(null);

  // Keep theme synchronized with OS preference changes & cross-tab storage edits
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => syncTheme();
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') syncTheme();
    };
    mq.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, [syncTheme]);

  // Global scroll progress tracker (feeds top progress rail)
  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      setScrollProgress(Math.min(Math.max(window.scrollY / maxScroll, 0), 1));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [setScrollProgress]);

  // Smooth inertia scrolling with Lenis (disabled automatically when motion is paused)
  useEffect(() => {
    if (isPaused) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    if (useAppStore.getState().selectedProject || useAppStore.getState().inquiryOpen) {
      lenis.stop();
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isPaused]);

  // Freeze background Lenis scrolling while any modal/drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (modalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [modalOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative min-h-screen bg-transparent text-[var(--text)]">
          {/* Full-screen looping background video with JS fade loop (no gradient overlays) */}
          <BackgroundVideo />

          {/* Chrome & interactive overlays */}
          <Preloader />
          <CustomCursor />
          <ScrollProgress />
          <Header />

          <main className="relative z-10">
            <AnimatedRoutes />
          </main>

          <Footer />

          <CaseStudyModal />
          <ProjectModal />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
