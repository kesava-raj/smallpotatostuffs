import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useAppStore } from '../store/useAppStore.ts';

const FIGURE_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/24f3c998-86fb-4f1d-9906-07c7fa740f8a.mp4';

// Snappier scrub tuning: effortless flick turns the full clip
const SENSITIVITY = 1.65;
const EPSILON = 0.016;

export function InteractiveFigure() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const theme = useAppStore((s) => s.theme);
  const preloaderDone = useAppStore((s) => s.preloaderDone);
  const isPaused = useAppStore((s) => s.isPaused);

  // Instant pointer parallax (runs at full frame rate alongside video seek)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.4 });
  const parallaxY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.4 });
  const tiltY = useSpring(useTransform(rawX, [-1, 1], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });
  const tiltX = useSpring(useTransform(rawY, [-1, 1], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const shiftX = useTransform(parallaxX, [-1, 1], [-22, 22]);
  const shiftY = useTransform(parallaxY, [-1, 1], [-12, 12]);

  // Scroll-driven cinematic zoom-in over the first viewport height
  const { scrollY } = useScroll();
  const scrollZoom = useTransform(scrollY, [0, 900], [1, 1.48]);
  const scrollLift = useTransform(scrollY, [0, 900], [0, -56]);
  const scrollOpacity = useTransform(scrollY, [0, 620, 980], [1, 0.92, 0.12]);
  const smoothZoom = useSpring(scrollZoom, { stiffness: 120, damping: 24 });
  const smoothLift = useSpring(scrollLift, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    let reduced = false;
    let canHover = true;
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      reduced = false;
    }
    try {
      canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    } catch {
      canHover = true;
    }

    if (reduced || isPaused) {
      v.pause();
      return;
    }

    if (!canHover) {
      const startAuto = () => {
        void v.play().catch(() => {
          // Ignore autoplay rejections
        });
      };
      if (v.readyState >= 3) {
        startAuto();
      } else {
        v.addEventListener('canplay', startAuto, { once: true });
      }
      return () => {
        v.removeEventListener('canplay', startAuto);
      };
    }

    let prevX: number | null = null;
    let targetTime = 0;
    let seeking = false;
    let requested = -1;

    const getDuration = () =>
      Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 0;

    const pump = () => {
      if (seeking || Math.abs(targetTime - v.currentTime) < EPSILON) return;
      seeking = true;
      requested = targetTime;
      try {
        if ('fastSeek' in v && typeof v.fastSeek === 'function' && Math.abs(targetTime - v.currentTime) > 0.35) {
          v.fastSeek(targetTime);
        } else {
          v.currentTime = targetTime;
        }
      } catch {
        seeking = false;
      }
    };

    const onSeeked = () => {
      seeking = false;
      if (Math.abs(targetTime - requested) >= EPSILON) pump();
    };

    const onPointerMove = (e: PointerEvent) => {
      // Instant parallax normalized to [-1, 1]
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);

      // Video frame scrub (inverted: left -> forward, right -> back)
      const d = getDuration();
      if (prevX === null || !d) {
        prevX = e.clientX;
        return;
      }
      const delta = prevX - e.clientX;
      prevX = e.clientX;
      if (!delta) return;

      const next = targetTime + (delta / window.innerWidth) * SENSITIVITY * d;
      targetTime = Math.max(0, Math.min(d, next));
      pump();
    };

    const resetAnchor = () => {
      prevX = null;
      rawX.set(0);
      rawY.set(0);
    };

    v.pause();
    const anchorFirstFrame = () => {
      targetTime = v.currentTime;
      if (!v.currentTime) {
        try {
          v.currentTime = 0.001;
        } catch {
          // Ignore seek errors before metadata is ready
        }
      }
    };

    v.addEventListener('loadeddata', anchorFirstFrame, { once: true });
    if (v.readyState >= 2) anchorFirstFrame();

    v.addEventListener('seeked', onSeeked);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', resetAnchor);
    window.addEventListener('blur', resetAnchor);
    document.addEventListener('visibilitychange', resetAnchor);

    return () => {
      v.removeEventListener('loadeddata', anchorFirstFrame);
      v.removeEventListener('seeked', onSeeked);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', resetAnchor);
      window.removeEventListener('blur', resetAnchor);
      document.removeEventListener('visibilitychange', resetAnchor);
    };
  }, [isPaused, rawX, rawY]);

  const isLight = theme === 'light';

  return (
    <motion.div
      role="img"
      aria-label="Interactive translucent 3D human figure that turns with your pointer and zooms as you scroll"
      style={{
        perspective: 1100,
        opacity: scrollOpacity,
      }}
      className="pointer-events-none absolute right-0 bottom-0 z-[5] aspect-[1049/1032] h-[54vh] max-w-[92vw] select-none sm:h-[66vh] lg:right-[2%] lg:h-[88vh] lg:max-w-[54vw]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={preloaderDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        <motion.div
          style={{
            scale: smoothZoom,
            y: smoothLift,
            x: shiftX,
            rotateY: tiltY,
            rotateX: tiltX,
            transformOrigin: '50% 85%',
            backgroundColor: isLight ? '#ffffff' : 'hsl(260 87% 3%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 18%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 16%, #000 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 18%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 16%, #000 100%)',
            WebkitMaskComposite: 'source-in',
            maskComposite: 'intersect',
          }}
          className="h-full w-full overflow-hidden will-change-transform"
        >
          <motion.video
            ref={videoRef}
            src={FIGURE_URL}
            muted
            playsInline
            loop
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
            className="block h-full w-full object-cover object-center transition-[filter] duration-500 will-change-transform"
            style={{
              y: shiftY,
              scale: 1.04,
              ...(isLight
                ? {
                    filter: 'brightness(1.18) saturate(1.24)',
                    mixBlendMode: 'multiply' as const,
                  }
                : {
                    filter:
                      'invert(1) hue-rotate(180deg) brightness(0.94) saturate(1.25)',
                    mixBlendMode: 'screen' as const,
                  }),
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
