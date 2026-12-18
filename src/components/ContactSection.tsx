import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { MagneticButton } from './MagneticButton.tsx';

const SCOPES = ['Web App', '3D / WebGL', 'Brand Site', 'E-Commerce', 'Design System'];
const BUDGETS = ['$2,000 – $5,000', '$5,000 – $10,000', '$10,000 – $18,000', '$18,000+'];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['3D / WebGL']);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-subtle)]/75 px-5 py-24 backdrop-blur-xs sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                05 — Start a Project
              </span>
            </div>

            <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:text-6xl">
              Let’s build something{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                unforgettable.
              </em>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Tell us what you’re launching, improving, or dreaming up. We reply
              within one business day with a clear scope and realistic timeline.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-muted)]">
            <a
              href="mailto:hello@smallpotatostuffs.dev"
              className="flex items-center gap-3 transition-colors hover:text-[var(--phantom)]"
            >
              <Mail className="h-4 w-4 text-[var(--phantom)]" aria-hidden="true" />
              hello@smallpotatostuffs.dev
            </a>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[var(--phantom)]" aria-hidden="true" />
              Remote-first · Working globally
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_-28px_var(--phantom-glow)] sm:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[340px] flex-col items-center justify-center gap-4 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--phantom-soft)] text-[var(--phantom)]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-[var(--text)]">
                  Brief received, {name}!
                </h3>
                <p className="max-w-md text-sm text-[var(--text-muted)]">
                  We’ll review your {selectedScopes.join(', ') || 'project'} details
                  ({budget}) and reach out to{' '}
                  <strong className="text-[var(--text)]">{email}</strong> within
                  24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-2 font-mono-tech text-xs tracking-wider text-[var(--phantom)] uppercase underline-offset-4 hover:underline"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                      Your name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors focus:border-[var(--phantom)] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                      Work email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors focus:border-[var(--phantom)] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="space-y-2.5">
                  <span className="block font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                    What are we building?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SCOPES.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleScope(scope)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[var(--phantom)] bg-[var(--phantom)] text-white'
                              : 'border-[var(--border)] bg-transparent text-[var(--text-muted)] hover:border-[var(--phantom)] hover:text-[var(--text)]'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="block font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                    Estimated budget
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((tier) => {
                      const active = budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBudget(tier)}
                          className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-xs transition-colors ${
                            active
                              ? 'border-[var(--phantom)] bg-[var(--phantom-soft)] font-medium text-[var(--phantom)]'
                              : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--phantom)] hover:text-[var(--text)]'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block space-y-2">
                  <span className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                    Project details
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, target launch date, or links we should check out..."
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors focus:border-[var(--phantom)] focus:outline-none"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-500">
                    {error}
                  </p>
                )}

                <MagneticButton type="submit" className="w-full py-3.5" cursorLabel="SEND">
                  Send project brief
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
