import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react';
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
  const theme = useAppStore((s) => s.theme);
  const isPaused = useAppStore((s) => s.isPaused);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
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
    const onScroll = () => setScrolled(window.scrollY > 36);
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
      <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'border-[var(--border-strong)] bg-[var(--surface-strong)] shadow-[0_14px_40px_-20px_var(--phantom-glow)] backdrop-blur-xl'
              : 'border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <div className="relative flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleMascotClick}
              onMouseEnter={() => setCursor(true, 'BOOP')}
              onMouseLeave={() => setCursor(false, '')}
              aria-label="Say hi to the coding potato"
              className={`group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 hover:-rotate-12 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] ${
                theme === 'dark'
                  ? 'bg-white/95 p-0.5 ring-1 ring-white/25 shadow-[0_0_20px_var(--phantom-glow)]'
                  : 'p-0'
              }`}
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
              className="font-display rounded-full text-sm font-semibold tracking-tight text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] sm:text-[15px]"
            >
              Small Potato{' '}
              <em className="font-serif-editorial text-[1.18em] font-normal italic text-[var(--phantom)]">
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
                  className="pointer-events-none absolute top-12 left-0 z-50 w-max rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-3.5 py-1.5 font-serif-editorial text-sm italic text-[var(--phantom)] shadow-lg backdrop-blur-md"
                >
                  {POTATO_QUIPS[quipIndex]}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onMouseEnter={() => setCursor(true)}
                onMouseLeave={() => setCursor(false)}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] ${
                    isActive
                      ? 'bg-[var(--phantom-soft)] text-[var(--phantom)]'
                      : 'text-[var(--text-muted)] hover:bg-[var(--phantom-soft)] hover:text-[var(--text)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Motion Pause / Play (WCAG 2.2.2) */}
            <button
              type="button"
              onClick={togglePaused}
              onMouseEnter={() => setCursor(true)}
              onMouseLeave={() => setCursor(false)}
              title={isPaused ? 'Play animations' : 'Pause animations'}
              aria-label={isPaused ? 'Play animations' : 'Pause animations'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)]"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              onMouseEnter={() => setCursor(true)}
              onMouseLeave={() => setCursor(false)}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div className="hidden md:block">
              <MagneticButton
                onClick={openInquiry}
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--phantom)] md:hidden"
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
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[var(--bg)] px-6 pt-28 pb-10 md:hidden"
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
                          ? 'text-[var(--phantom)]'
                          : 'text-[var(--text)] hover:text-[var(--phantom)]'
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
