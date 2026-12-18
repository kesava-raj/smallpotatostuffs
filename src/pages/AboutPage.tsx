import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PRINCIPLES, STATS, TEAM } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from '../components/MagneticButton.tsx';
import { TestimonialsSection } from '../components/TestimonialsSection.tsx';
import potatoMark from '../assets/potato-mark.png';

export function AboutPage() {
  const openInquiry = useAppStore((s) => s.openInquiry);
  const theme = useAppStore((s) => s.theme);

  return (
    <div className="relative z-10 px-5 pt-32 pb-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-24">
        {/* Hero */}
        <header className="grid grid-cols-1 items-center gap-12 border-b border-[var(--border)] pb-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                About the Studio
              </span>
            </div>
            <h1 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)]">
              Humble name.{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                Serious
              </em>{' '}
              web craft.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              We called it <strong className="text-[var(--text)]">Small Potato Stuffs</strong> because the best work rarely comes from giant bloated agencies. It comes from a tight crew of builders who care deeply about typography, speed, and making the web fun to explore again.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <MagneticButton onClick={openInquiry}>
                Work with us
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_24px_60px_-28px_var(--phantom-glow)]">
              <img
                src="/images/about-studio.jpg"
                alt="Small Potato Stuffs minimalist creative studio desk in natural morning light"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="flex items-center gap-3 border-t border-[var(--border)] bg-[var(--surface-glass)] p-4 backdrop-blur-md">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    theme === 'dark' ? 'bg-white/95 p-0.5' : ''
                  }`}
                >
                  <img
                    src={potatoMark}
                    alt="Coding potato mascot"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text)]">
                    Founded 2026
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Remote-first across 3 time zones
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="border-t border-[var(--border)] pt-5">
              <p className="font-display text-4xl font-semibold tracking-tight tabular-nums text-[var(--text)] sm:text-5xl">
                {stat.value.toFixed(stat.decimals ?? 0)}
                <span className="text-[var(--phantom)]">{stat.suffix}</span>
              </p>
              <p className="mt-2 font-mono-tech text-xs tracking-wider text-[var(--text-muted)] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* Studio Principles */}
        <section className="space-y-10">
          <div className="space-y-3">
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              What we believe
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
              Four rules we{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                build by.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRINCIPLES.map((p, idx) => (
              <motion.article
                key={p.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-7 backdrop-blur-md"
              >
                <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                  {p.index}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[var(--text)]">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {p.description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Team Roster */}
        <section className="space-y-10">
          <div className="space-y-3">
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              The people behind the pixels
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
              Small crew,{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                senior only.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-6 backdrop-blur-md transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--phantom-soft)] font-display text-lg font-semibold text-[var(--phantom)]">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                      {member.name}
                    </h3>
                    <p className="font-serif-editorial text-base italic text-[var(--phantom)]">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {member.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <TestimonialsSection />
    </div>
  );
}
