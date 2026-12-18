import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore.ts';

export function ProjectModal() {
  const open = useAppStore((s) => s.inquiryOpen);
  const prefilledBrief = useAppStore((s) => s.prefilledBrief);
  const close = useAppStore((s) => s.closeInquiry);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open && prefilledBrief) {
      setBrief(prefilledBrief);
    }
  }, [open, prefilledBrief]);

  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) return;
    setSent(true);
  };

  const resetAndClose = () => {
    close();
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setBrief('');
    }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto overscroll-contain border-l border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-2xl sm:p-9"
            data-lenis-prevent
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="font-mono-tech text-[11px] tracking-widest text-[var(--phantom)] uppercase">
                    Quick Brief
                  </p>
                  <h2
                    id="project-modal-title"
                    className="font-display text-2xl font-semibold text-[var(--text)]"
                  >
                    Start a project
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close inquiry drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--phantom)] hover:text-[var(--phantom)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {sent ? (
                <div className="space-y-4 py-12 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--phantom-soft)] text-[var(--phantom)]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                    We’ve got your brief!
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    Expect a reply at{' '}
                    <strong className="text-[var(--text)]">{email}</strong> within
                    one business day.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full bg-[var(--phantom)] px-5 py-2.5 text-sm font-medium text-white"
                  >
                    Back to site
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <label className="block space-y-1.5">
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-[var(--phantom)] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-[var(--phantom)] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                      Tell us briefly
                    </span>
                    <textarea
                      rows={5}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Website redesign, 3D launch page, full-stack MVP..."
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-[var(--phantom)] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--phantom)] px-5 py-3 text-sm font-medium text-white shadow-[0_10px_28px_-10px_var(--phantom-glow)] transition-colors hover:bg-[var(--phantom-deep)]"
                  >
                    Send brief
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            <p className="border-t border-[var(--border)] pt-4 font-mono-tech text-[11px] text-[var(--text-muted)]">
              Small Potato Stuffs · hello@smallpotatostuffs.dev
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
