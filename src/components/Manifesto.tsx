import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { STATS } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';

const STATEMENT =
  'We craft sharp, interactive websites beyond the ordinary grid — pairing surgical web engineering with cinematic 3D motion so your brand feels impossible to ignore.';

function RevealWord({
  word,
  progress,
  range,
  highlight,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${
        highlight
          ? 'font-serif-editorial text-[1.14em] font-normal italic text-[var(--phantom)]'
          : 'text-[var(--text)]'
      }`}
    >
      {word}
    </motion.span>
  );
}

function CountUpStat({
  value,
  suffix,
  label,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const isPaused = useAppStore((s) => s.isPaused);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (isPaused) {
      setDisplay(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, isPaused]);

  return (
    <div
      ref={ref}
      className="border-t border-[var(--border)] pt-5 transition-colors hover:border-[var(--phantom)]"
    >
      <p className="font-display text-4xl font-semibold tracking-tight tabular-nums text-[var(--text)] sm:text-5xl">
        {display.toFixed(decimals)}
        <span className="text-[var(--phantom)]">{suffix}</span>
      </p>
      <p className="mt-2 font-mono-tech text-xs tracking-wider text-[var(--text-muted)] uppercase">
        {label}
      </p>
    </div>
  );
}

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const words = STATEMENT.split(' ');
  const highlightSet = new Set(['interactive', '3D', 'motion', 'impossible']);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              01 — Our Manifesto
            </span>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[var(--text-muted)] sm:text-right">
            Big agencies sell bloated decks. We stay{' '}
            <em className="font-serif-editorial text-sm italic text-[var(--phantom)]">
              small potatoes
            </em>{' '}
            on purpose — just senior builders shipping crisp work.
          </p>
        </div>

        <h2 className="font-display max-w-5xl text-[clamp(1.9rem,4.5vw,4.1rem)] leading-[1.12] font-semibold tracking-[-0.03em]">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = Math.min(start + 1.4 / words.length, 1);
            const clean = word.replace(/[.,—]/g, '');
            return (
              <RevealWord
                key={`${word}-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                highlight={highlightSet.has(clean)}
              />
            );
          })}
        </h2>

        <div className="grid grid-cols-2 gap-8 pt-6 lg:grid-cols-4">
          {STATS.map((stat) => (
            <CountUpStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              decimals={stat.decimals}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
