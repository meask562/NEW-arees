import * as React from 'react';

/**
 * Arees institutional mark.
 * ---------------------------------------------------------------------------
 * A clean SVG rendition of the Arees Waqf Foundation mark:
 * a stylized green leaf resting on three concentric ripple rings.
 * Uses `currentColor` so you can tint it by setting text color on a parent.
 *
 * If a higher-fidelity SVG is provided later by the foundation's brand
 * team, replace the paths in-place — the viewBox (0 0 64 64) and the
 * `currentColor` contract are the stable API consumed by header + footer.
 */
export function AreesMark({
  className,
  title = 'Arees Waqf Foundation',
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={className}
      fill="none"
    >
      {/* Leaf body */}
      <path
        d="M7.5 22.4c4.6-6.8 14.8-11.9 25.3-11.9 8 0 14.5 3 20.7 8.1 1.1.9 1 2.5-.2 3.2-7 4.1-15.5 6.3-24 6.3-8.8 0-16.9-1.6-22-3.6-1.2-.4-1.6-1.9-.8-3z"
        fill="currentColor"
      />
      {/* Leaf stem curl */}
      <path
        d="M48.2 18.5c2-2 4.3-4.1 4.3-7 0-1.7-1.2-3.2-3.3-3.2-2.1 0-4 1.8-4 4 0 1.7.7 3.1 1.9 4.3.4.4 1 .4 1.1-.1z"
        fill="currentColor"
      />
      {/* Three concentric ripple rings (the "plate") */}
      <g
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M10 36c4.8 2.9 12.5 4.6 22 4.6s17.2-1.7 22-4.6" />
        <path d="M13 42c4.2 2.6 11 4.1 19 4.1s14.8-1.5 19-4.1" />
        <path d="M17 48c3.5 2.1 8.9 3.4 15 3.4s11.5-1.3 15-3.4" />
      </g>
    </svg>
  );
}
