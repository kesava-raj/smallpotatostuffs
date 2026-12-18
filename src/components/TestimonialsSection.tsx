import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/content.ts';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      aria-label="Client testimonials"
      className="relative z-10 border-t border-[var(--border)] px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-8 backdrop-blur-md sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[var(--phantom)]/15 blur-3xl"
          />

          <div className="relative z-10 space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Quote className="h-5 w-5 text-[var(--phantom)]" aria-hidden="true" />
                <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                  Client notes
                </span>
              </div>

              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                0{index + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>

            <div className="min-h-[160px] sm:min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <p className="font-serif-editorial text-3xl leading-[1.2] font-normal text-[var(--text)] sm:text-4xl">
                    “{current.quote}”
                  </p>
                  <footer className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold text-[var(--text)]">
                      {current.author}
                    </span>
                    <span className="text-[var(--phantom)]">·</span>
                    <span className="text-[var(--text-muted)]">
                      {current.role}, {current.company}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-6">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.author}
                    type="button"
                    aria-label={`Show quote from ${item.author}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index
                        ? 'w-8 bg-[var(--phantom)]'
                        : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--phantom-bright)]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
