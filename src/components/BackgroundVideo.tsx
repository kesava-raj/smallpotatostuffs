import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore.ts';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4';

const FADE_DURATION = 0.5;

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPaused = useAppStore((s) => s.isPaused);
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPaused) {
      video.pause();
    } else {
      void video.play().catch(() => {
        // Ignore autoplay rejections if browser blocks playback
      });
    }
  }, [isPaused]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;
    let replayTimer: number | null = null;
    let disposed = false;

    const updateOpacity = () => {
      if (disposed || !video) return;

      const duration = video.duration;
      const current = video.currentTime;

      if (Number.isFinite(duration) && duration > 0) {
        let opacity = 1;
        if (current < FADE_DURATION) {
          opacity = Math.max(0, Math.min(1, current / FADE_DURATION));
        } else if (duration - current < FADE_DURATION) {
          opacity = Math.max(0, Math.min(1, (duration - current) / FADE_DURATION));
        }
        video.style.opacity = String(opacity);
      } else {
        video.style.opacity = '0';
      }

      rafId = requestAnimationFrame(updateOpacity);
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      if (replayTimer !== null) window.clearTimeout(replayTimer);
      replayTimer = window.setTimeout(() => {
        if (disposed || useAppStore.getState().isPaused) return;
        video.currentTime = 0;
        void video.play().catch(() => {
          // Ignore autoplay rejections if browser blocks playback
        });
      }, 100);
    };

    video.addEventListener('ended', handleEnded);
    if (!useAppStore.getState().isPaused) {
      void video.play().catch(() => {
        // Ignore autoplay rejections if browser blocks playback
      });
    }
    rafId = requestAnimationFrame(updateOpacity);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (replayTimer !== null) window.clearTimeout(replayTimer);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg)]"
    >
      {/* Luminance-to-alpha key: strips only the dark background so the original dark-theme tubes float on pure white */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter
            id="dark-tubes-on-white"
            colorInterpolationFilters="sRGB"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <feColorMatrix
              type="matrix"
              values="
                1   0   0   0  0
                0   1   0   0  0
                0   0   1   0  0
                6.2 6.2 5.0 0 -0.62
              "
            />
          </filter>
        </defs>
      </svg>

      {/* Looping video with custom JS fade-in / fade-out (no gradient overlays on the video) */}
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: 0,
          filter:
            theme === 'light'
              ? 'url(#dark-tubes-on-white) hue-rotate(-52deg) saturate(1.18)'
              : 'hue-rotate(-52deg) saturate(1.15)',
        }}
      />
    </div>
  );
}
