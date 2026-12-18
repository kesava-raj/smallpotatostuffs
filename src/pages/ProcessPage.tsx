import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MessageSquare, ShieldCheck, Rocket, Layers } from 'lucide-react';
import { PROCESS_STEPS, QUALITY_GATES } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from '../components/MagneticButton.tsx';

const CADENCE_ITEMS = [
  {
    icon: MessageSquare,
    title: 'Async-first updates',
    detail: 'Short Loom walkthroughs every Friday plus direct Slack access — no pointless status meetings.',
  },
  {
    icon: Layers,
    title: 'Live staging links',
    detail: 'Every sprint ships to a real preview URL so you test real interactions on your own phone, not static slides.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean ownership',
    detail: 'Your GitHub repo, your Figma file, your analytics keys from day one — zero proprietary black boxes.',
  },
  {
    icon: Rocket,
    title: '30-day launch cushion',
    detail: 'We stick around after go-live to squash edge-case bugs, tune copy, and watch real performance metrics.',
  },
];

export function ProcessPage() {
  const ref = useRef<HTMLElement>(null);
  const openInquiry = useAppStore((s) => s.openInquiry);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.7', 'end 0.65'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative z-10 px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-24">
        <header className="max-w-3xl space-y-5 border-b border-[var(--border)] pb-12">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              Studio Methodology
            </span>
          </div>
          <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)]">
            How we go from{' '}
            <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
              sketch
            </em>{' '}
            to shipped.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            A calm, disciplined four-phase workflow built to keep momentum high,
            feedback effortless, and quality uncompromising from week one to launch day.
          </p>
        </header>

        {/* Scroll-linked timeline */}
        <section ref={ref} className="relative pl-8 sm:pl-14">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full bg-[var(--border)] sm:left-4"
          />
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
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-7 backdrop-blur-md sm:p-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-9 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--phantom)] bg-[var(--bg)] sm:-left-[45px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--phantom)]" />
                </span>

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                  <div className="space-y-3">
                    <p className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                      Phase {item.step} — {item.duration}
                    </p>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
                      {item.title}
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2 md:max-w-[260px] md:justify-end">
                    {item.outputs.map((out) => (
                      <span
                        key={out}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--text)]"
                      >
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Collaboration norms */}
        <section className="space-y-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            How we{' '}
            <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
              collaborate
            </em>
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CADENCE_ITEMS.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-6 backdrop-blur-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--phantom-soft)] text-[var(--phantom)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pre-launch quality gates */}
        <section className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 sm:p-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                Pre-launch checklist
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)]">
                Four quality gates before anything goes live.
              </h2>
            </div>
            <MagneticButton onClick={openInquiry}>
              Start your build
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {QUALITY_GATES.map((gate) => (
              <div
                key={gate.title}
                className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                    {gate.title}
                  </h3>
                  <span className="font-mono-tech text-xs font-medium text-[var(--phantom)]">
                    {gate.metric}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {gate.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
