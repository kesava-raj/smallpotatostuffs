import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowRight, Check } from 'lucide-react';
import { MagneticButton } from './MagneticButton.tsx';
import { useAppStore } from '../store/useAppStore.ts';
import potatoMark from '../assets/potato-mark.png';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const theme = useAppStore((s) => s.theme);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  theme === 'dark'
                    ? 'bg-white/95 p-1 ring-1 ring-white/25'
                    : ''
                }`}
              >
                <img
                  src={potatoMark}
                  alt="Small Potato Stuffs mascot"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-tight text-[var(--text)]">
                  Small Potato{' '}
                  <em className="font-serif-editorial text-[1.15em] font-normal italic text-[var(--phantom)]">
                    Stuffs
                  </em>
                </p>
                <p className="font-serif-editorial text-sm italic text-[var(--phantom)]">
                  Monthly spud dispatch
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm text-[var(--text-muted)]">
              Occasional notes on WebGL experiments, frontend engineering tricks,
              and new launches. Zero spam.
            </p>
            <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
              <input
                type="email"
                required
                aria-label="Email address for newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:border-[var(--phantom)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label={subscribed ? 'Subscribed' : 'Subscribe to newsletter'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--phantom)] text-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)]"
              >
                {subscribed ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="font-mono-tech text-[11px] text-[var(--phantom)]">
                You’re in — thanks for subscribing.
              </p>
            )}
          </div>

          <div className="space-y-3 md:col-span-2">
            <p className="font-mono-tech text-xs tracking-widest text-[var(--text-muted)] uppercase">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text)]">
              {[
                ['Home', '/'],
                ['Work', '/work'],
                ['Services', '/services'],
                ['Pricing', '/pricing'],
                ['Process', '/process'],
                ['About', '/about'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="transition-colors hover:text-[var(--phantom)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="font-mono-tech text-xs tracking-widest text-[var(--text-muted)] uppercase">
              Socials
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text)]">
              {['X / Twitter', 'GitHub', 'LinkedIn', 'Dribbble'].map((social) => (
                <li key={social}>
                  <Link
                    to="/contact"
                    className="transition-colors hover:text-[var(--phantom)]"
                  >
                    {social}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-start md:col-span-2 md:items-end">
            <MagneticButton
              variant="secondary"
              onClick={scrollToTop}
              ariaLabel="Back to top"
              className="px-4 py-2.5 text-xs"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </MagneticButton>
          </div>
        </div>

        {/* Oversized editorial wordmark with coding-potato mascot peek */}
        <div className="overflow-hidden border-y border-[var(--border)] py-6 sm:py-8">
          <p className="font-display flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[clamp(2.4rem,9vw,8rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[var(--text)] select-none">
            <span>Small</span>
            <em className="font-serif-editorial text-[1.14em] font-normal italic text-[var(--phantom)]">
              Potato
            </em>
            <span
              className={`inline-flex h-[0.78em] w-[0.78em] items-center justify-center rounded-full align-middle transition-transform duration-300 hover:-rotate-12 hover:scale-110 ${
                theme === 'dark' ? 'bg-white/95 p-[0.06em]' : ''
              }`}
            >
              <img
                src={potatoMark}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain"
              />
            </span>
            <span>Stuffs</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} Small Potato Stuffs. All rights reserved.</p>
          <p>Freshly peeled &amp; shipped with React, Framer Motion &amp; Aqua Splash.</p>
        </div>
      </div>
    </footer>
  );
}
