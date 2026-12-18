import { useState } from 'react';
import type { Project } from '../data/content.ts';

interface Props {
  pattern: Project['pattern'];
  accent: string;
  accentAlt: string;
  image?: string;
  alt?: string;
  className?: string;
}

export function ProjectArtwork({
  pattern,
  accent,
  accentAlt,
  image,
  alt = '',
  className = '',
}: Props) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden bg-[var(--bg-subtle)] ${className}`}
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.14) 0%, transparent 32%, rgba(0,0,0,0.08) 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[var(--bg-subtle)] ${className}`}
      aria-hidden="true"
    >
      {/* Atmospheric gradient backdrop */}
      <div
        className="absolute inset-0 opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          background: `radial-gradient(circle at 28% 25%, ${accent}44, transparent 58%), radial-gradient(circle at 78% 82%, ${accentAlt}33, transparent 55%)`,
        }}
      />

      {/* Crisp procedural geometric SVG art per project */}
      <svg
        viewBox="0 0 600 380"
        className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {pattern === 'orbit' && (
          <g>
            <circle cx="300" cy="190" r="138" stroke={accent} strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="300" cy="190" r="96" stroke={accentAlt} strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="6 6" />
            <ellipse cx="300" cy="190" rx="185" ry="68" transform="rotate(-18 300 190)" stroke={accent} strokeWidth="1.8" strokeOpacity="0.7" />
            <ellipse cx="300" cy="190" rx="160" ry="52" transform="rotate(24 300 190)" stroke={accentAlt} strokeWidth="1.3" strokeOpacity="0.55" />
            <circle cx="300" cy="190" r="46" fill={accent} fillOpacity="0.24" stroke={accentAlt} strokeWidth="2" />
            <circle cx="300" cy="190" r="18" fill={accentAlt} />
            <circle cx="456" cy="138" r="7" fill={accentAlt} />
            <circle cx="156" cy="236" r="5" fill={accent} />
          </g>
        )}

        {pattern === 'bars' && (
          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
              const heights = [62, 118, 92, 174, 138, 224, 192, 248, 212, 276];
              const h = heights[i];
              const x = 104 + i * 42;
              return (
                <rect
                  key={i}
                  x={x}
                  y={320 - h}
                  width="24"
                  height={h}
                  rx="6"
                  fill={i >= 7 ? accentAlt : accent}
                  fillOpacity={0.22 + i * 0.07}
                  stroke={accentAlt}
                  strokeOpacity="0.4"
                />
              );
            })}
            <path
              d="M116 250 L200 195 L284 155 L368 110 L494 58"
              stroke={accentAlt}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="494" cy="58" r="7" fill={accentAlt} />
          </g>
        )}

        {pattern === 'waves' && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const y = 90 + i * 40;
              return (
                <path
                  key={i}
                  d={`M0 ${y} C 120 ${y - 48 + i * 8}, 210 ${y + 52 - i * 6}, 310 ${y} C 410 ${y - 52 + i * 6}, 500 ${y + 48 - i * 8}, 600 ${y}`}
                  stroke={i % 2 === 0 ? accent : accentAlt}
                  strokeWidth={i === 2 ? '2.5' : '1.4'}
                  strokeOpacity={0.28 + i * 0.1}
                />
              );
            })}
            <circle cx="300" cy="190" r="34" fill={accent} fillOpacity="0.22" stroke={accentAlt} strokeWidth="2" />
          </g>
        )}

        {pattern === 'nodes' && (
          <g>
            <path
              d="M120 110 L260 155 L300 95 L430 140 L480 250 L330 285 L220 240 Z"
              stroke={accent}
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M120 110 L220 240 L260 155 L330 285 L430 140"
              stroke={accentAlt}
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="5 5"
            />
            {[
              [120, 110, 10],
              [260, 155, 16],
              [300, 95, 9],
              [430, 140, 14],
              [480, 250, 11],
              [330, 285, 13],
              [220, 240, 9],
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r * 1.9} fill={accent} fillOpacity="0.14" />
                <circle cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? accent : accentAlt} />
              </g>
            ))}
          </g>
        )}

        {pattern === 'prism' && (
          <g>
            <polygon points="300,48 452,140 452,272 300,334 148,272 148,140" stroke={accent} strokeWidth="1.5" strokeOpacity="0.55" fill={accent} fillOpacity="0.08" />
            <polygon points="300,82 414,152 414,250 300,300 186,250 186,152" stroke={accentAlt} strokeWidth="1.5" strokeOpacity="0.7" fill={accentAlt} fillOpacity="0.12" />
            <line x1="300" y1="48" x2="300" y2="334" stroke={accentAlt} strokeOpacity="0.45" />
            <line x1="148" y1="140" x2="452" y2="272" stroke={accent} strokeOpacity="0.35" />
            <line x1="452" y1="140" x2="148" y2="272" stroke={accent} strokeOpacity="0.35" />
            <circle cx="300" cy="190" r="24" fill={accentAlt} fillOpacity="0.9" />
          </g>
        )}

        {pattern === 'grid' && (
          <g>
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3, 4, 5, 6].map((col) => {
                const isLit = (row + col) % 3 === 0 || (row === 2 && col === 3);
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={115 + col * 54}
                    y={66 + row * 52}
                    width="40"
                    height="38"
                    rx="8"
                    fill={isLit ? accent : accentAlt}
                    fillOpacity={row === 2 && col === 3 ? 0.85 : isLit ? 0.25 : 0.08}
                    stroke={accentAlt}
                    strokeOpacity={isLit ? 0.55 : 0.18}
                  />
                );
              }),
            )}
          </g>
        )}
      </svg>

      {/* Subtle top-left glass reflection sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 45%)',
        }}
      />
    </div>
  );
}
