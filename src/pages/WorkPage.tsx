import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/content.ts';
import type { Project, ProjectCategory } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { ProjectArtwork } from '../components/ProjectArtwork.tsx';
import { MagneticButton } from '../components/MagneticButton.tsx';

function ArchiveCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const setCursor = useAppStore((s) => s.setCursor);

  const handleMouseMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={project.featuredSpan ? 'lg:col-span-2' : ''}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onPointerMove={handleMouseMove}
        onPointerEnter={() => setCursor(true, 'VIEW')}
        onPointerLeave={() => setCursor(false, '')}
        className="spotlight-card group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)]"
      >
        <div
          className={`relative w-full overflow-hidden border-b border-[var(--border)] ${
            project.featuredSpan ? 'aspect-[16/8.2]' : 'aspect-[16/10.2]'
          }`}
        >
          <ProjectArtwork
            pattern={project.pattern}
            accent={project.accent}
            accentAlt={project.accentAlt}
            image={project.image}
            alt={`${project.title} — ${project.tagline}`}
            className="h-full w-full"
          />
          <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between">
            <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
            <span className="font-mono-tech rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] text-white backdrop-blur-md">
              {project.year}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-serif-editorial text-base italic text-[var(--phantom)]">
                  {project.index} — {project.client}
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-[1.75rem]">
                  {project.title}
                </h2>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-all duration-300 group-hover:border-[var(--phantom)] group-hover:bg-[var(--phantom)] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--phantom-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--phantom)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs">
              {project.metrics.slice(0, 2).map((m) => (
                <span key={m.label} className="text-[var(--text-muted)]">
                  {m.label}:{' '}
                  <strong className="font-mono-tech text-[var(--phantom)]">
                    {m.value}
                  </strong>
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const openProject = useAppStore((s) => s.openProject);
  const openInquiry = useAppStore((s) => s.openInquiry);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="relative z-10 px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Page Header */}
        <header className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                Portfolio Archive — 2025–2026
              </span>
            </div>
            <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)]">
              Selected{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                work.
              </em>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Product launches, full-stack web apps, headless storefronts, and
              interactive 3D moments built by Small Potato Stuffs. Click any case
              study to inspect architecture, stack, and outcomes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] p-1.5 backdrop-blur-md"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-page-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--phantom)] shadow-[0_6px_20px_-6px_var(--phantom-glow)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ArchiveCard
                key={project.id}
                project={project}
                onSelect={openProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA band */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-glass)] p-8 backdrop-blur-md sm:flex-row sm:items-center sm:p-12">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
              Have a project ready to{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                ship?
              </em>
            </h2>
            <p className="max-w-lg text-sm text-[var(--text-muted)]">
              We have two kickoff slots open for Q1 2027. Share your goals and
              we’ll reply with a clear scope in 24 hours.
            </p>
          </div>
          <MagneticButton onClick={openInquiry} cursorLabel="CHAT">
            Start a project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </section>
      </div>
    </div>
  );
}
