import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content.ts';

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.72', 'end 0.65'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={ref}
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                04 — How We Work
              </span>
            </div>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-5xl">
              From spark to{' '}
              <em className="font-serif-editorial text-[1.14em] font-normal italic text-[var(--phantom)]">
                launch.
              </em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            A tight, transparent four-step workflow designed for founders and
            product teams who value velocity without cutting craft.
          </p>
        </div>

        <div className="relative pl-8 sm:pl-14">
          {/* Background vertical track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full bg-[var(--border)] sm:left-4"
          />
          {/* Scroll-driven glowing Phantom Blue progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-[var(--phantom-bright)] to-[var(--phantom)] shadow-[0_0_16px_var(--phantom-glow)] sm:left-4"
          />

          <div className="space-y-8">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-6 backdrop-blur-md transition-colors hover:border-[var(--border-strong)] sm:p-8"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--phantom)] bg-[var(--bg)] sm:-left-[45px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--phantom)]" />
                </span>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs font-medium text-[var(--phantom)]">
                        STEP {item.step}
                      </span>
                      <span className="text-[var(--border-strong)]">/</span>
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {item.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2 sm:max-w-[220px] sm:justify-end">
                    {item.outputs.map((output) => (
                      <span
                        key={output}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-muted)]"
                      >
                        {output}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
