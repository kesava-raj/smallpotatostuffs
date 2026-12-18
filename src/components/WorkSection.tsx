import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/content.ts';
import type { Project, ProjectCategory } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { ProjectArtwork } from './ProjectArtwork.tsx';

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const setCursor = useAppStore((s) => s.setCursor);

  const handleMouseMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--spot-x', `${x}px`);
    e.currentTarget.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
            project.featuredSpan ? 'aspect-[16/8.2]' : 'aspect-[16/10.5]'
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
            <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono-tech text-[11px] font-medium tracking-wider text-white uppercase backdrop-blur-md">
              {project.category}
            </span>
            <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono-tech text-[11px] text-white/90 backdrop-blur-md">
              {project.year}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-widest text-[var(--phantom)] uppercase">
                  {project.index} · {project.location} · {project.area}
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-[1.7rem]">
                  {project.title}
                </h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-all duration-300 group-hover:border-[var(--phantom)] group-hover:bg-[var(--phantom)] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--phantom-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--phantom)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="font-mono-tech text-xs font-medium text-[var(--text)]">
              {project.metrics[0].label}:{' '}
              <span className="text-[var(--phantom)]">
                {project.metrics[0].value}
              </span>
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const openProject = useAppStore((s) => s.openProject);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="relative z-10 px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                02 — Selected Work
              </span>
            </div>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-5xl">
              Crafted to perform.
              <br />
              <span className="text-[var(--text-muted)]">
                Built to{' '}
                <em className="font-serif-editorial text-[1.14em] font-normal italic text-[var(--phantom)]">
                  remember.
                </em>
              </span>
            </h2>
          </div>

          {/* Native smooth animated category filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-scrollbar flex w-full min-w-0 max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--surface-glass)] p-1.5 backdrop-blur-md sm:w-fit"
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
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] sm:px-4 ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--phantom)] shadow-[0_6px_20px_-6px_var(--phantom-glow)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={openProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
