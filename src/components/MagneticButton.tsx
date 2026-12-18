import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore.ts';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  cursorLabel?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  cursorLabel = '',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isPaused = useAppStore((s) => s.isPaused);
  const setCursor = useAppStore((s) => s.setCursor);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPaused || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    setCursor(false, '');
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phantom)]';

  const variantStyles = {
    primary:
      'bg-[var(--phantom)] text-white shadow-[0_10px_30px_-10px_var(--phantom-glow)] hover:bg-[var(--phantom-deep)]',
    secondary:
      'border border-[var(--border-strong)] bg-[var(--surface-glass)] text-[var(--text)] backdrop-blur-md hover:border-[var(--phantom)] hover:bg-[var(--phantom-soft)]',
    ghost:
      'border border-[var(--border)] bg-transparent text-[var(--text)] hover:border-[var(--phantom)] hover:text-[var(--phantom)]',
  }[variant];

  const inner = (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={() => setCursor(true, cursorLabel)}
      onPointerLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={onClick}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onClick={onClick}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </button>
      )}
    </motion.div>
  );

  return inner;
}
