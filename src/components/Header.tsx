import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from './MagneticButton.tsx';
import { POTATO_QUIPS } from '../data/content.ts';
import potatoMark from '../assets/potato-mark.png';

const NAV_LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quipIndex, setQuipIndex] = useState<number | null>(null);
  const location = useLocation();
  const isPaused = useAppStore((s) => s.isPaused);
  const togglePaused = useAppStore((s) => s.togglePaused);
  const openInquiry = useAppStore((s) => s.openInquiry);
  const setCursor = useAppStore((s) => s.setCursor);

  useEffect(() => {
    if (quipIndex === null) return;
    const timer = window.setTimeout(() => setQuipIndex(null), 2600);
    return () => window.clearTimeout(timer);
  }, [quipIndex]);

  const handleMascotClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % POTATO_QUIPS.length));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`pointer-events-none fixed top-0 right-0 left-0 z-40 flex justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'px-4 pt-3 sm:px-6' : 'px-0 pt-0 sm:px-6'
        }`}
      >
        <div
          className={`glass-notch pointer-events-auto flex items-center justify-between gap-4 border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-8 ${
            scrolled
              ? 'w-full max-w-5xl rounded-full px-3.5 py-2 sm:px-4'
              : 'w-full rounded-b-[24px] border-t-0 px-4 py-3 sm:glass-notch-docked sm:w-auto sm:min-w-[min(92vw,960px)] sm:rounded-b-[28px] sm:px-6 sm:py-3'
          }`}
        >
          {/* Subtle top specular glass glint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--phantom-bright)]/55 to-transparent"
          />

          {/* Brand */}
          <div className="relative flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handleMascotClick}
              onMouseEnter={() => setCursor(true, 'BOOP')}
              onMouseLeave={() => setCursor(false, '')}
              aria-label="Say hi to the coding potato"
              className="group relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/95 p-0.5 ring-1 ring-white/30 shadow-[0_0_20px_var(--phantom-glow)] transition-transform duration-300 hover:-rotate-12 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] sm:h-9 sm:w-9"
            >
              <img
                src={potatoMark}
                alt="Small Potato Stuffs mascot"
                className="h-full w-full object-contain"
              />
            </button>

            <Link
              to="/"
              onMouseEnter={() => setCursor(true)}
              onMouseLeave={() => setCursor(false)}
              onClick={() => setMobileOpen(false)}
              className="font-display whitespace-nowrap rounded-full text-sm font-semibold tracking-tight text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] sm:text-[15px]"
            >
              Small Potato{' '}
              <em className="font-serif-editorial text-[1.18em] font-normal italic text-[var(--phantom-bright)]">
                Stuffs
              </em>
            </Link>

            <AnimatePresence>
              {quipIndex !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  role="status"
                  className="pointer-events-none absolute top-12 left-0 z-50 w-max rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-3.5 py-1.5 font-serif-editorial text-sm italic text-[var(--phantom-bright)] shadow-lg backdrop-blur-xl"
                >
                  {POTATO_QUIPS[quipIndex]}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Navigation inside subtle glass pill rail */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => setCursor(true)}
                  onMouseLeave={() => setCursor(false)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] lg:px-4 ${
                    isActive
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="notch-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[var(--phantom-bright)]/40 bg-[var(--phantom)]/22 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Motion Pause / Play (WCAG 2.2.2) */}
            <button
              type="button"
              onClick={togglePaused}
              onMouseEnter={() => setCursor(true)}
              onMouseLeave={() => setCursor(false)}
              title={isPaused ? 'Play animations' : 'Pause animations'}
              aria-label={isPaused ? 'Play animations' : 'Pause animations'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[var(--text-muted)] transition-colors hover:border-[var(--phantom-bright)]/60 hover:text-[var(--phantom-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] sm:h-9 sm:w-9"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <div className="hidden md:block">
              <MagneticButton
                onClick={() => openInquiry()}
                className="px-4 py-2 text-xs"
                cursorLabel="CHAT"
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </MagneticButton>
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] text-[var(--text)] transition-colors hover:border-[var(--phantom-bright)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[var(--bg)]/95 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {[{ label: 'Home', to: '/' }, ...NAV_LINKS, { label: 'Contact', to: '/contact' }].map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `font-display block border-b border-[var(--border)] py-4 text-3xl font-semibold transition-colors ${
                        isActive
                          ? 'text-[var(--phantom-bright)]'
                          : 'text-[var(--text)] hover:text-[var(--phantom-bright)]'
                      }`
                    }
                  >
                    <span className="font-mono-tech mr-3 text-xs text-[var(--phantom)]">
                      0{i + 1}
                    </span>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <MagneticButton
                onClick={() => {
                  setMobileOpen(false);
                  openInquiry();
                }}
                className="w-full py-3.5"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <p className="font-mono-tech text-center text-xs text-[var(--text-muted)]">
                hello@smallpotatostuffs.dev
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
