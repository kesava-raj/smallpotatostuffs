import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Minus, Plus, Sparkles } from 'lucide-react';
import {
  PRICING_ADDONS,
  PRICING_COMPARISON,
  PRICING_FAQS,
  PRICING_TIERS,
  RETAINER_TIERS,
} from '../data/content.ts';
import { useAppStore } from '../store/useAppStore.ts';
import { MagneticButton } from '../components/MagneticButton.tsx';
import potatoMark from '../assets/potato-mark.png';

type BillingMode = 'project' | 'retainer';

const formatUsd = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean') {
    return value ? (
      <Check
        className="mx-auto h-4 w-4 text-[var(--phantom)]"
        aria-label="Included"
      />
    ) : (
      <Minus
        className="mx-auto h-4 w-4 text-[var(--text-faint)] opacity-50"
        aria-label="Not included"
      />
    );
  }
  return <span className="text-xs font-medium text-[var(--text)]">{value}</span>;
}

export function PricingPage() {
  const [mode, setMode] = useState<BillingMode>('project');
  const [selectedTierId, setSelectedTierId] = useState<string>('golden-crisp');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['webgl-hero']);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const openInquiry = useAppStore((s) => s.openInquiry);
  const theme = useAppStore((s) => s.theme);

  const activeTiers = mode === 'project' ? PRICING_TIERS : RETAINER_TIERS;
  const chosenProjectTier =
    PRICING_TIERS.find((t) => t.id === selectedTierId) ?? PRICING_TIERS[1];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = PRICING_ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const weeksDelta = selectedAddons.reduce((sum, id) => {
    const addon = PRICING_ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.weeksDelta : 0);
  }, 0);

  const estimatedTotal = chosenProjectTier.price + addonTotal;
  const estimatedWeeks = Math.max(
    1.5,
    Math.round((chosenProjectTier.weeks + weeksDelta) * 2) / 2,
  );

  const handleLockEstimate = () => {
    const addonLabels = selectedAddons
      .map((id) => PRICING_ADDONS.find((a) => a.id === id)?.label)
      .filter(Boolean);
    const brief = [
      `Plan: ${chosenProjectTier.name} (${chosenProjectTier.priceLabel})`,
      addonLabels.length ? `Add-ons: ${addonLabels.join(', ')}` : 'Add-ons: None',
      `Estimated total: ${formatUsd(estimatedTotal)} (~${estimatedWeeks} weeks)`,
      '',
      'Tell us a bit about your launch:',
    ].join('\n');
    openInquiry(brief);
  };

  const handleSelectCard = (tierId: string) => {
    if (mode === 'project') {
      setSelectedTierId(tierId);
      const target = document.getElementById('box-builder');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const retainer = RETAINER_TIERS.find((t) => t.id === tierId);
      openInquiry(
        retainer
          ? `Retainer plan: ${retainer.name} (${retainer.priceLabel}${retainer.cadence})\n\nGoals & team context:`
          : '',
      );
    }
  };

  return (
    <div className="relative z-10 px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-24">
        {/* Header */}
        <header className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[var(--phantom)]" aria-hidden="true" />
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                Transparent Pricing — Pick your spud size
              </span>
            </div>
            <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)]">
              Small potato.{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                Honest
              </em>{' '}
              pricing.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              No surprise agency retainers or bloated PDFs. Choose a one-time
              build, subscribe to an embedded crew, or customize your own box
              below for an instant estimate.
            </p>
          </div>

          {/* One-time vs Retainer Switcher */}
          <div
            role="tablist"
            aria-label="Billing mode"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] p-1.5 backdrop-blur-md"
          >
            {(
              [
                { id: 'project', label: 'One-time build' },
                { id: 'retainer', label: 'Monthly care' },
              ] as const
            ).map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setMode(opt.id)}
                  className={`relative rounded-full px-5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? 'text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--phantom)] shadow-[0_6px_20px_-6px_var(--phantom-glow)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Pricing Cards */}
        <AnimatePresence mode="wait">
          <motion.section
            key={mode}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {activeTiers.map((tier) => {
              const isSelected = mode === 'project' && selectedTierId === tier.id;
              return (
                <article
                  key={tier.id}
                  className={`spotlight-card flex flex-col justify-between gap-8 rounded-3xl p-7 sm:p-9 ${
                    tier.highlighted || isSelected
                      ? 'border-[var(--phantom)] bg-[var(--surface)] shadow-[0_24px_60px_-28px_var(--phantom-glow)]'
                      : 'bg-[var(--surface-glass)]'
                  }`}
                >
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {tier.timeline}
                      </span>
                      {tier.badge && (
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                            tier.highlighted
                              ? 'bg-[var(--phantom)] text-white'
                              : 'bg-[var(--phantom-soft)] text-[var(--phantom)]'
                          }`}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)]">
                        {tier.name}
                      </h2>
                      <p className="font-serif-editorial mt-1 text-lg italic text-[var(--phantom)]">
                        {tier.subtitle}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-2 border-y border-[var(--border)] py-5">
                      <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-[var(--text)] sm:text-5xl">
                        {tier.priceLabel}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {tier.cadence}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {tier.description}
                    </p>

                    <ul className="space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--phantom)]"
                            aria-hidden="true"
                          />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10">
                    <MagneticButton
                      variant={tier.highlighted || isSelected ? 'primary' : 'secondary'}
                      onClick={() => handleSelectCard(tier.id)}
                      className="w-full"
                      cursorLabel={mode === 'project' ? 'PICK' : 'BOOK'}
                    >
                      {mode === 'project'
                        ? isSelected
                          ? 'Customize in estimator'
                          : `Pick ${tier.name}`
                        : `Start ${tier.name}`}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </article>
              );
            })}
          </motion.section>
        </AnimatePresence>

        {/* Interactive Build Your Own Box Estimator */}
        <section id="box-builder" className="scroll-mt-28 space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
                Interactive Estimator
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-5xl">
                Build your own{' '}
                <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                  potato box.
                </em>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--text-muted)]">
              Pick a base build and toggle the extras you need — estimate updates
              live in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Base tier + add-ons */}
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-3">
                <p className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                  1. Base size
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {PRICING_TIERS.map((tier) => {
                    const active = selectedTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? 'border-[var(--phantom)] bg-[var(--phantom-soft)] shadow-[0_10px_28px_-14px_var(--phantom-glow)]'
                            : 'border-[var(--border)] bg-[var(--surface-glass)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <p className="font-display text-lg font-semibold text-[var(--text)]">
                          {tier.name}
                        </p>
                        <p className="font-mono-tech mt-1 text-xs font-medium text-[var(--phantom)]">
                          {tier.priceLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <p className="font-mono-tech text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                  2. Toppings &amp; add-ons
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PRICING_ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? 'border-[var(--phantom)] bg-[var(--surface)] shadow-[0_12px_30px_-16px_var(--phantom-glow)]'
                            : 'border-[var(--border)] bg-[var(--surface-glass)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-white transition-colors ${
                                active
                                  ? 'border-[var(--phantom)] bg-[var(--phantom)]'
                                  : 'border-[var(--border-strong)] bg-transparent'
                              }`}
                            >
                              {active && <Check className="h-3 w-3" aria-hidden="true" />}
                            </span>
                            <span className="text-sm font-semibold text-[var(--text)]">
                              {addon.label}
                            </span>
                          </div>
                          <p className="pl-6 text-xs leading-relaxed text-[var(--text-muted)]">
                            {addon.detail}
                          </p>
                        </div>
                        <span className="font-mono-tech shrink-0 text-xs font-medium text-[var(--phantom)]">
                          +{formatUsd(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky live estimate card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-[0_24px_60px_-28px_var(--phantom-glow)] sm:p-8">
                <div className="flex items-center gap-3.5 border-b border-[var(--border)] pb-5">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                      theme === 'dark' ? 'bg-white/95 p-1' : ''
                    }`}
                  >
                    <img
                      src={potatoMark}
                      alt="Small Potato Stuffs mascot"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-[var(--text)]">
                      Your Box Summary
                    </p>
                    <p className="font-serif-editorial text-sm italic text-[var(--phantom)]">
                      Freshly baked estimate
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">
                      Base: <strong className="text-[var(--text)]">{chosenProjectTier.name}</strong>
                    </span>
                    <span className="font-mono-tech text-[var(--text)]">
                      {formatUsd(chosenProjectTier.price)}
                    </span>
                  </div>

                  {selectedAddons.length > 0 ? (
                    selectedAddons.map((id) => {
                      const addon = PRICING_ADDONS.find((a) => a.id === id);
                      if (!addon) return null;
                      return (
                        <div key={id} className="flex items-center justify-between text-xs">
                          <span className="text-[var(--text-muted)]">{addon.label}</span>
                          <span className="font-mono-tech text-[var(--phantom)]">
                            +{formatUsd(addon.price)}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-xs italic text-[var(--text-faint)]">
                      No extra toppings selected yet.
                    </p>
                  )}
                </div>

                <div className="space-y-1 border-t border-[var(--border)] pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-[var(--text-muted)]">
                      Estimated total
                    </span>
                    <span className="font-display text-4xl font-semibold tabular-nums text-[var(--phantom)]">
                      {formatUsd(estimatedTotal)}
                    </span>
                  </div>
                  <p className="text-right font-mono-tech text-xs text-[var(--text-muted)]">
                    Est. delivery: ~{estimatedWeeks} weeks
                  </p>
                </div>

                <MagneticButton
                  onClick={handleLockEstimate}
                  className="w-full py-3.5"
                  cursorLabel="LOCK"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Lock in this estimate
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>

                <p className="text-center text-xs text-[var(--text-faint)]">
                  Estimate is non-binding — we finalize a fixed quote after a
                  15-minute chat.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              Side-by-side
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)]">
              Compare every{' '}
              <em className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--phantom)]">
                option.
              </em>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-md">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="p-5 font-medium text-[var(--text-muted)]">Feature</th>
                  <th className="p-5 text-center font-display text-base font-semibold text-[var(--text)]">
                    Tater
                  </th>
                  <th className="bg-[var(--phantom-soft)] p-5 text-center font-display text-base font-semibold text-[var(--phantom)]">
                    Golden Crisp
                  </th>
                  <th className="p-5 text-center font-display text-base font-semibold text-[var(--text)]">
                    Loaded Spud
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-[var(--border)] last:border-b-0"
                  >
                    <td className="p-4 pl-5 text-[var(--text)]">{row.feature}</td>
                    <td className="p-4 text-center">
                      <CellValue value={row.tater} />
                    </td>
                    <td className="bg-[var(--phantom-soft)]/50 p-4 text-center">
                      <CellValue value={row.golden} />
                    </td>
                    <td className="p-4 text-center">
                      <CellValue value={row.loaded} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing FAQ */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <span className="font-serif-editorial text-lg italic text-[var(--phantom)]">
              Pricing FAQ
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)]">
              Straight answers, no fine print.
            </h2>
          </div>

          <div className="lg:col-span-8">
            {PRICING_FAQS.map((item, idx) => {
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
