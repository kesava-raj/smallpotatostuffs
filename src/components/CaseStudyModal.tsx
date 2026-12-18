import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { ProjectArtwork } from './ProjectArtwork.tsx';
import { MagneticButton } from './MagneticButton.tsx';

export function CaseStudyModal() {
  const project = useAppStore((s) => s.selectedProject);
  const closeProject = useAppStore((s) => s.closeProject);
  const openProject = useAppStore((s) => s.openProject);
  const openInquiry = useAppStore((s) => s.openInquiry);

  useEffect(() => {
    if (!project) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, closeProject]);

  const currentIdx = project
    ? PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeProject}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeProject}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-[var(--phantom)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
            >
              <div className="aspect-[16/7.5] w-full border-b border-[var(--border)]">
                <ProjectArtwork
                  pattern={project.pattern}
                  accent={project.accent}
                  accentAlt={project.accentAlt}
                  image={project.image}
                  alt={project.title}
                  className="h-full w-full"
                />
              </div>

              <div className="space-y-8 p-6 sm:p-10">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[var(--phantom)] uppercase">
                    <span>Project {project.index}</span>
                    <span>·</span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.location}</span>
                    <span>·</span>
                    <span>{project.area}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>
                  <h2
                    id="case-study-title"
                    className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl"
                  >
                    {project.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[var(--text-muted)]">
                    {project.description}
                  </p>
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <p className="font-display text-2xl font-semibold text-[var(--phantom)] sm:text-3xl">
                        {metric.value}
                      </p>
                      <p className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase sm:text-[11px]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div className="space-y-2">
                    <h3 className="font-mono-tech text-xs tracking-widest text-[var(--phantom)] uppercase">
                      The Challenge
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-mono-tech text-xs tracking-widest text-[var(--phantom)] uppercase">
                      Our Solution
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
                  <div className="space-y-3">
                    <h3 className="font-mono-tech text-xs tracking-widest text-[var(--text-muted)] uppercase">
                      Deliverables
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[var(--text)]">
                      {project.deliverables.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-mono-tech text-xs tracking-widest text-[var(--text-muted)] uppercase">
                      Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[var(--phantom-soft)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--phantom)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                  <div className="flex items-center gap-2">
                    {prevProject && (
                      <button
                        type="button"
                        onClick={() => openProject(prevProject)}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Prev
                      </button>
                    )}
                    {nextProject && (
                      <button
                        type="button"
                        onClick={() => openProject(nextProject)}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)]"
                      >
                        Next
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <MagneticButton
                    onClick={() => {
                      closeProject();
                      openInquiry();
                    }}
                  >
                    Build something similar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
