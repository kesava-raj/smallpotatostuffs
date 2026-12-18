import { TECH_STACK_ROW_A, TECH_STACK_ROW_B } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';

function TickerItem({ label, italic }: { label: string; italic?: boolean }) {
  return (
    <span className="group flex shrink-0 items-center gap-8 px-4 sm:gap-10 sm:px-5">
      <span
        className={`tracking-tight text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--phantom)] ${
          italic
            ? 'font-serif-editorial text-2xl italic sm:text-4xl'
            : 'font-display text-xl font-medium sm:text-3xl'
        }`}
      >
        {label}
      </span>
      <span
        className="h-1.5 w-1.5 rounded-full bg-[var(--phantom)] opacity-55"
        aria-hidden="true"
      />
    </span>
  );
}

export function MarqueeTicker() {
  const isPaused = useAppStore((s) => s.isPaused);

  return (
    <section
      aria-label="Technologies and capabilities"
      className="marquee-container relative z-10 overflow-hidden border-y border-[var(--border)] bg-[var(--surface-glass)] py-7 backdrop-blur-md"
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-32"
      />

      <div className="space-y-4">
        <div className={`marquee-track-left ${isPaused ? 'marquee-paused' : ''}`}>
          {[...TECH_STACK_ROW_A, ...TECH_STACK_ROW_A].map((item, idx) => (
            <TickerItem key={`a-${idx}`} label={item} italic={idx % 2 === 1} />
          ))}
        </div>

        <div className={`marquee-track-right ${isPaused ? 'marquee-paused' : ''}`}>
          {[...TECH_STACK_ROW_B, ...TECH_STACK_ROW_B].map((item, idx) => (
            <TickerItem key={`b-${idx}`} label={item} italic={idx % 2 === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
