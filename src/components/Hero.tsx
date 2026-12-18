import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from './MagneticButton.tsx';

const LINE_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const preloaderDone = useAppStore((s) => s.preloaderDone);
  const openInquiry = useAppStore((s) => s.openInquiry);
  const theme = useAppStore((s) => s.theme);

  const reveal = preloaderDone ? 'visible' : 'hidden';

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen flex-col justify-between overflow-visible px-5 pt-28 pb-10 sm:px-8 lg:px-12"
    >
      {/* Blurred backdrop shape centered behind hero content */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[527px] w-[984px] max-w-[100vw] -translate-x-1/2 -translate-y-1/2 blur-[82px] transition-colors duration-500 ${
          theme === 'dark'
            ? 'bg-[#030b0f] opacity-90'
            : 'bg-white opacity-75'
        }`}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <div className="max-w-3xl space-y-8">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={reveal === 'visible' ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease: LINE_EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--phantom-bright)] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--phantom)]" />
            </span>
            <span className="text-xs font-medium text-[var(--text)]">
              Now booking Q1 2027 — <em className="font-serif-editorial text-sm italic text-[var(--phantom)]">Web &amp; Interactive Studio</em>
            </span>
          </motion.div>

          {/* Oversized expressive display headline */}
          <h1 className="font-display text-[clamp(3rem,7.6vw,6.8rem)] leading-[0.96] font-semibold tracking-[-0.04em] text-[var(--text)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={reveal === 'visible' ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.78, delay: 0.08, ease: LINE_EASE }}
              >
                Small team.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={reveal === 'visible' ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.78, delay: 0.18, ease: LINE_EASE }}
              >
                <em className="font-serif-editorial mr-2 inline-block text-[1.16em] leading-[0.9] font-normal italic text-[var(--phantom)] sm:mr-3">
                  Massive
                </em>
                digital
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={reveal === 'visible' ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.78, delay: 0.28, ease: LINE_EASE }}
              >
                experiences.
              </motion.span>
            </span>
          </h1>

          {/* Concise agency value prop */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={reveal === 'visible' ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.42, ease: LINE_EASE }}
            className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          >
            <strong className="font-semibold text-[var(--text)]">
              Small Potato Stuffs
            </strong>{' '}
            is a creative web development agency engineering fast, interactive
            websites, custom WebGL worlds, and full-stack web apps built to stand
            out and convert.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={reveal === 'visible' ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.54, ease: LINE_EASE }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <MagneticButton onClick={openInquiry} cursorLabel="START">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Start a project
            </MagneticButton>
            <MagneticButton href="#work" variant="secondary" cursorLabel="VIEW">
              Explore selected work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom meta bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={reveal === 'visible' ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-4 border-t border-[var(--border)] pt-5"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-muted)]">
          <span className="font-mono-tech">Est. 2026</span>
          <span className="hidden sm:inline text-[var(--phantom)]">—</span>
          <span>Freshly peeled code, zero half-baked pixels</span>
          <span className="hidden sm:inline text-[var(--phantom)]">—</span>
          <em className="font-serif-editorial text-sm italic text-[var(--text)]">Remote worldwide</em>
        </div>

        <a
          href="#work"
          className="group inline-flex items-center gap-2 font-mono-tech text-xs tracking-wider text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--phantom)]"
        >
          Scroll to explore
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] transition-colors group-hover:border-[var(--phantom)]">
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
