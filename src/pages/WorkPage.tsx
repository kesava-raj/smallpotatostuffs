import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List, MapPin } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/content.ts';
import type { Project, ProjectCategory } from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { ProjectArtwork } from '../components/ProjectArtwork.tsx';
import { MagneticButton } from '../components/MagneticButton.tsx';

type ViewMode = 'gallery' | 'index';

function GalleryCard({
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
      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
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
            alt={`${project.title} — ${project.location}`}
            className="h-full w-full"
          />
          <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
            <span className="font-mono-tech rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] text-white backdrop-blur-md">
              {project.area} · {project.year}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-serif-editorial flex items-center gap-1.5 text-base italic text-[var(--phantom)]">
                  <span>{project.index}</span>
                  <span>—</span>
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.location}</span>
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-[1.8rem]">
                  {project.title}
                </h2>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-all duration-300 group-hover:border-[var(--phantom)] group-hover:bg-[var(--phantom)] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs">
            <span className="text-[var(--text-muted)]">
              Client: <strong className="font-medium text-[var(--text)]">{project.client}</strong>
            </span>
            <span className="text-[var(--text-muted)]">
              {project.metrics[0].label}:{' '}
              <strong className="font-mono-tech text-[var(--phantom)]">
                {project.metrics[0].value}
              </strong>
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

function IndexList({
  projects,
  onSelect,
}: {
  projects: Project[];
  onSelect: (p: Project) => void;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(
    projects[0]?.id ?? null,
  );
  const setCursor = useAppStore((s) => s.setCursor);
  const activePreview =
    projects.find((p) => p.id === hoveredId) ?? projects[0] ?? null;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {projects.map((project, idx) => {
          const isHovered = activePreview?.id === project.id;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelect(project)}
              onMouseEnter={() => {
                setHoveredId(project.id);
                setCursor(true, 'OPEN');
              }}
              onMouseLeave={() => setCursor(false, '')}
              className={`group flex w-full items-center justify-between gap-4 border-b border-[var(--border)] py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)] ${
                idx === 0 ? 'border-t' : ''
              }`}
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono-tech text-xs text-[var(--phantom)]">
                  {project.index}
                </span>
                <div>
                  <h2
                    className={`font-display text-2xl font-semibold tracking-tight transition-transform duration-300 sm:text-3xl ${
                      isHovered
                        ? 'translate-x-1 text-[var(--phantom)]'
                        : 'text-[var(--text)]'
                    }`}
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {project.location} · {project.category} · {project.area}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span className="hidden font-mono-tech text-xs text-[var(--text-muted)] sm:inline">
                  {project.year}
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                    isHovered
                      ? 'border-[var(--phantom)] bg-[var(--phantom)] text-white'
                      : 'border-[var(--border)] text-[var(--text-muted)]'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live architectural preview frame on hover */}
      <div className="hidden lg:col-span-5 lg:block">
        {activePreview && (
          <div className="sticky top-28 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_24px_60px_-28px_var(--phantom-glow)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePreview.id}
                initial={{ opacity: 0.2, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="aspect-[16/11] w-full overflow-hidden border-b border-[var(--border)]">
                  <img
                    src={activePreview.image}
                    alt={`${activePreview.title} — ${activePreview.location}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2 p-6">
                  <p className="font-serif-editorial text-base italic text-[var(--phantom)]">
                    {activePreview.client} — {activePreview.location}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {activePreview.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');
  const openProject = useAppStore((s) => s.openProject);
  const openInquiry = useAppStore((s) => s.openInquiry);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="relative z-10 px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Editorial Archive Header */}
        <header className="space-y-8 border-b border-[var(--border)] pb-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                Spaces &amp; Studios — Selected Archive
              </span>
            </div>
            <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)]">
              Digital homes for{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                architecture
              </em>{' '}
              &amp; interiors.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Most of our clients design physical spaces — private villas, boutique
              hotels, commercial studios, and bespoke furniture. We craft quiet,
              image-first websites that give their photography room to breathe and
              turn admirers into commissions.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            {/* Typology filter tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by typology"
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
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:px-4 ${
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

            {/* Gallery vs Index switch */}
            <div
              role="group"
              aria-label="View layout"
              className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] p-1 backdrop-blur-md"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'gallery'}
                onClick={() => setViewMode('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'gallery'
                    ? 'bg-[var(--phantom-soft)] text-[var(--phantom)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Gallery
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'index'}
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[var(--phantom-soft)] text-[var(--phantom)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                Index
              </button>
            </div>
          </div>
        </header>

        {/* Archive Body */}
        <AnimatePresence mode="wait">
          {viewMode === 'gallery' ? (
            <motion.div
              key="gallery"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <GalleryCard
                    key={project.id}
                    project={project}
                    onSelect={openProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="index"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <IndexList projects={filtered} onSelect={openProject} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA band tailored to architects & interior designers */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-glass)] p-8 backdrop-blur-md sm:flex-row sm:items-center sm:p-12">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
              Run an architecture or interiors{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                practice?
              </em>
            </h2>
            <p className="max-w-lg text-sm text-[var(--text-muted)]">
              Let’s build a quiet, image-first portfolio that lets your spaces speak
              for themselves — and converts press &amp; referrals into real inquiries.
            </p>
          </div>
          <MagneticButton onClick={() => openInquiry()} cursorLabel="CHAT">
            Start a project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </section>
      </div>
    </div>
  );
}
