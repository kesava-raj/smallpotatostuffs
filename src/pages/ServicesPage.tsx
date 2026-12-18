import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Plus, Minus } from 'lucide-react';
import {
  ENGAGEMENT_MODELS,
  FAQS,
  SERVICES,
  TECH_STACK_ROW_A,
  TECH_STACK_ROW_B,
} from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from '../components/MagneticButton.tsx';

export function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const openInquiry = useAppStore((s) => s.openInquiry);

  return (
    <div className="relative z-10 px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-24">
        {/* Header */}
        <header className="max-w-3xl space-y-5 border-b border-[var(--border)] pb-12">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              Capabilities &amp; Pricing
            </span>
          </div>
          <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)]">
            What we{' '}
            <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
              craft.
            </em>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            End-to-end web development, interactive 3D experiences, and design
            systems tailored for ambitious teams that want software that feels
            thoughtful and unmistakably theirs.
          </p>
        </header>

        {/* Detailed Service Cards */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: idx * 0.05 }}
              className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-7 backdrop-blur-md transition-colors hover:border-[var(--border-strong)] sm:p-9"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                    Discipline {service.number}
                  </span>
                  <span className="font-mono-tech rounded-full border border-[var(--border)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
                    {service.timeline}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-[1.75rem]">
                  {service.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.summary}
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[var(--text)]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[var(--phantom)]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </section>

        {/* Engagement Models */}
        <section className="space-y-10">
          <div className="space-y-3">
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              Ways to work together
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-5xl">
              Clear scope,{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                zero surprises.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.name}
                className={`flex flex-col justify-between gap-8 rounded-3xl border p-8 backdrop-blur-md ${
                  model.highlighted
                    ? 'border-[var(--phantom)] bg-[var(--surface)] shadow-[0_24px_60px_-28px_var(--phantom-glow)]'
                    : 'border-[var(--border)] bg-[var(--surface-glass)]'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                        model.highlighted
                          ? 'bg-[var(--phantom)] text-white'
                          : 'bg-[var(--phantom-soft)] text-[var(--phantom)]'
                      }`}
                    >
                      {model.tag}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {model.cadence}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[var(--text)]">
                      {model.name}
                    </h3>
                    <p className="font-display mt-2 text-3xl font-semibold text-[var(--phantom)]">
                      {model.price}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {model.description}
                  </p>

                  <ul className="space-y-2.5 border-t border-[var(--border)] pt-5">
                    {model.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--phantom)]"
                          aria-hidden="true"
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <MagneticButton
                  variant={model.highlighted ? 'primary' : 'secondary'}
                  onClick={openInquiry}
                  className="w-full"
                >
                  Book a discovery call
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            ))}
          </div>
        </section>

        {/* Core Tech Matrix */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-8 backdrop-blur-md sm:p-10">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-semibold text-[var(--text)] sm:text-3xl">
              Preferred{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                stack
              </em>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Battle-tested tools chosen for speed, maintainability, and longevity.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[...TECH_STACK_ROW_A, ...TECH_STACK_ROW_B].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono-tech text-xs text-[var(--text)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              Frequently asked
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)]">
              Good things to know before we start.
            </h2>
          </div>

          <div className="lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`border-b border-[var(--border)] ${
                    idx === 0 ? 'border-t' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)]"
                  >
                    <span className="font-display text-lg font-medium text-[var(--text)] sm:text-xl">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--phantom)]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden pb-6 text-sm leading-relaxed text-[var(--text-muted)]"
                      >
                        {item.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
