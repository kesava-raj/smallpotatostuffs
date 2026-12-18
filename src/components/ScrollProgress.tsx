import { useAppStore } from '../store/useAppStore.ts';

export function ScrollProgress() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[var(--phantom-deep)] via-[var(--phantom)] to-[var(--phantom-bright)] transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </div>
  );
}
