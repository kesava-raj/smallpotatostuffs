import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from './MagneticButton.tsx';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const openInquiry = useAppStore((s) => s.openInquiry);
  const setCursor = useAppStore((s) => s.setCursor);
  const active = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-5 py-24 backdrop-blur-xs sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                03 — Capabilities
              </span>
            </div>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-5xl">
              Full-spectrum{' '}
              <em className="font-serif-editorial text-[1.14em] font-normal italic text-[var(--phantom)]">
                web craft.
              </em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            From zero-to-one marketing launches and WebGL experiences to scalable
            full-stack apps — everything ships clean, fast, and tailored to your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive numbered rows */}
          <div className="lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => {
                    setActiveIndex(idx);
                    setCursor(true);
                  }}
                  onMouseLeave={() => setCursor(false)}
                  aria-expanded={isSelected}
                  className={`group flex w-full flex-col gap-3 border-b border-[var(--border)] py-7 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] ${
                    idx === 0 ? 'border-t' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono-tech text-sm font-medium transition-colors ${
                          isSelected
                            ? 'text-[var(--phantom)]'
                            : 'text-[var(--text-faint)]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`font-display text-xl font-semibold tracking-tight transition-all duration-300 sm:text-2xl ${
                          isSelected
                            ? 'translate-x-1 text-[var(--text)]'
                            : 'text-[var(--text-muted)] group-hover:translate-x-1 group-hover:text-[var(--text)]'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isSelected
                          ? 'rotate-45 border-[var(--phantom)] bg-[var(--phantom)] text-white'
                          : 'border-[var(--border)] text-[var(--text-muted)]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden pl-10 text-sm leading-relaxed text-[var(--text-muted)] sm:pl-12"
                      >
                        {service.summary}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Sticky live capability preview panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-[0_24px_60px_-28px_var(--phantom-glow)] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[var(--phantom-soft)] px-3 py-1 font-mono-tech text-[11px] font-medium tracking-widest text-[var(--phantom)] uppercase">
                      {active.tag}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      Typ. {active.timeline}
                    </span>
                  </div>

                  {/* Subtle architectural visual banner */}
                  <div className="studio-grid relative h-32 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]">
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 72% 38%, var(--phantom-glow), transparent 65%)',
                      }}
                    />
                    <span className="font-display absolute right-5 bottom-2 text-7xl font-bold tracking-tighter text-[var(--phantom)]/25 select-none">
                      {active.number}
                    </span>
                    <span className="font-serif-editorial absolute top-4 left-4 text-base italic text-[var(--text-muted)]">
                      Discipline {active.number}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <p className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                      Key Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {active.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[var(--text)]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[var(--phantom)]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MagneticButton onClick={openInquiry} className="w-full" cursorLabel="BOOK">
                    Discuss {active.tag.toLowerCase()}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
