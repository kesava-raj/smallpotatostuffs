import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore.ts';
import potatoMark from '../assets/potato-mark.png';

export function Preloader() {
  const preloaderDone = useAppStore((s) => s.preloaderDone);
  const setPreloaderDone = useAppStore((s) => s.setPreloaderDone);
  const theme = useAppStore((s) => s.theme);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (preloaderDone) return;

    const duration = 1050;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(setPreloaderDone, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [preloaderDone, setPreloaderDone]);

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] p-6 sm:p-10"
          aria-live="polite"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs tracking-widest text-[var(--text-muted)] uppercase">
              Studio Boot · 2026
            </span>
            <button
              type="button"
              onClick={setPreloaderDone}
              className="font-mono-tech text-xs tracking-widest text-[var(--phantom)] uppercase underline-offset-4 hover:underline"
            >
              Skip
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col items-start gap-4 overflow-hidden sm:flex-row sm:items-center sm:gap-6">
              <motion.span
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full sm:h-20 sm:w-20 ${
                  theme === 'dark'
                    ? 'bg-white/95 p-1.5 ring-1 ring-white/25 shadow-[0_0_32px_var(--phantom-glow)]'
                    : ''
                }`}
              >
                <img
                  src={potatoMark}
                  alt="Small Potato Stuffs"
                  className="h-full w-full object-contain"
                />
              </motion.span>
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl"
              >
                Small Potato{' '}
                <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                  Stuffs
                </em>
              </motion.p>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
              <motion.div
                className="h-full bg-[var(--phantom)]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.08 }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <p className="font-mono-tech text-xs text-[var(--text-muted)]">
              Engineering interactive web worlds
            </p>
            <span className="font-display text-5xl font-semibold tabular-nums text-[var(--phantom)] sm:text-7xl">
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
