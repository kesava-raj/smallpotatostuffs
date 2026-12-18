import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useAppStore } from '../store/useAppStore.ts';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const cursorActive = useAppStore((s) => s.cursorActive);
  const cursorLabel = useAppStore((s) => s.cursorLabel);
  const isPaused = useAppStore((s) => s.isPaused);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { damping: 26, stiffness: 320, mass: 0.5 });
  const ringY = useSpring(mouseY, { damping: 26, stiffness: 320, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => {
      const active = mq.matches && !isPaused;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-ready', active);
    };
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      document.body.classList.remove('custom-cursor-ready');
    };
  }, [isPaused]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {/* Inner precision dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible ? (cursorLabel ? 0 : 1) : 0,
          scale: cursorActive ? 0.4 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-[var(--phantom)]"
      />

      {/* Outer spring ring / label pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: cursorLabel ? 84 : cursorActive ? 54 : 36,
          height: cursorLabel ? 34 : cursorActive ? 54 : 36,
          marginLeft: cursorLabel ? -42 : cursorActive ? -27 : -18,
          marginTop: cursorLabel ? -17 : cursorActive ? -27 : -18,
          backgroundColor: cursorLabel
            ? 'var(--phantom)'
            : cursorActive
              ? 'var(--phantom-soft)'
              : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-[var(--phantom-bright)] backdrop-blur-xs"
      >
        {cursorLabel && (
          <span className="font-mono-tech text-[10px] font-medium tracking-widest text-white uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}
