import { Clock, Globe, Mail } from 'lucide-react';
import { ContactSection } from '../components/ContactSection.tsx';

export function ContactPage() {
  return (
    <div className="relative z-10 pt-24">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: Mail,
              label: 'Direct email',
              value: 'hello@smallpotatostuffs.dev',
            },
            {
              icon: Clock,
              label: 'Response time',
              value: 'Within 1 business day',
            },
            {
              icon: Globe,
              label: 'Availability',
              value: '2 slots open for Q1 2027',
            },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] p-4 backdrop-blur-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--phantom-soft)] text-[var(--phantom)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif-editorial text-sm italic text-[var(--phantom)]">
                  {label}
                </p>
                <p className="text-sm font-medium text-[var(--text)]">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
