/**
 * V4 — Institutional Modern (Misk-style) primitives
 * ---------------------------------------------------------------------------
 * Small building blocks for the Misk-style system: eyebrows, hairline rules,
 * oversized stat numbers, lead paragraphs, image plates, pull quotes. Server
 * components — pure presentation.
 *
 * Export names are preserved from V2/V3 so the rest of the codebase keeps
 * compiling. Visual treatment pivots to the V4 white+green aesthetic.
 */

import * as React from 'react';
import { cn } from '@/lib/utils';

/* ─── Rule ───────────────────────────────────────────────────────────── */

type RuleProps = {
  variant?: 'thin' | 'thick' | 'gold' | 'double';
  className?: string;
};

export function Rule({ variant = 'thin', className }: RuleProps) {
  return (
    <hr
      className={cn(
        'rule',
        variant === 'thick' && 'rule-thick',
        variant === 'gold' && 'rule-gold',
        variant === 'double' && 'rule-double',
        className
      )}
      aria-hidden="true"
    />
  );
}

/* ─── Eyebrow ────────────────────────────────────────────────────────── */

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cn('eyebrow', className)}>{children}</p>;
}

/* ─── Folio Number ───────────────────────────────────────────────────── */

const toArabicIndic = (n: number): string =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

type FolioProps = {
  n: number;
  className?: string;
};

export function FolioNumber({ n, className }: FolioProps) {
  return (
    <span className={cn('folio', className)}>
      {toArabicIndic(n)}{' '}
      <span className="text-charcoal-200">/</span>{' '}
      {n.toString().padStart(2, '0')}
    </span>
  );
}

/* ─── Drop-cap / Lead paragraph ──────────────────────────────────────── */

type DropCapProps = {
  children: React.ReactNode;
  className?: string;
};

export function DropCap({ children, className }: DropCapProps) {
  return <p className={cn('dropcap measure', className)}>{children}</p>;
}

/* ─── Marginalia ─────────────────────────────────────────────────────── */

type MarginaliaProps = {
  children: React.ReactNode;
  side?: 'start' | 'end';
  className?: string;
};

export function Marginalia({
  children,
  side = 'end',
  className,
}: MarginaliaProps) {
  return (
    <aside
      className={cn(
        'marginalia border-ink-500/50 py-2',
        side === 'end' ? 'border-s-2 ps-5' : 'border-e-2 pe-5',
        className
      )}
    >
      {children}
    </aside>
  );
}

/* ─── Pull Quote ─────────────────────────────────────────────────────── */

type PullQuoteProps = {
  children: React.ReactNode;
  attribution?: React.ReactNode;
  className?: string;
};

export function PullQuote({
  children,
  attribution,
  className,
}: PullQuoteProps) {
  return (
    <figure className={cn('my-12', className)}>
      <blockquote className="pullquote">{children}</blockquote>
      {attribution ? (
        <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-300">
          — {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ─── Numbered Item ─────────────────────────────────────────────────── */

type NumberedItemProps = {
  n: number;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function NumberedItem({
  n,
  title,
  children,
  className,
}: NumberedItemProps) {
  return (
    <li
      className={cn(
        'grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-paper-300 py-7',
        className
      )}
    >
      <span className="folio pt-1 text-base">{toArabicIndic(n)}</span>
      <h3 className="text-2xl font-bold leading-snug text-charcoal-500">
        {title}
      </h3>
      {children ? (
        <div className="col-start-2 text-base leading-relaxed text-charcoal-300">
          {children}
        </div>
      ) : null}
    </li>
  );
}

/* ─── Stat Number ────────────────────────────────────────────────────── */

type StatNumberProps = {
  value: React.ReactNode;
  label: React.ReactNode;
  source?: React.ReactNode;
  className?: string;
};

export function StatNumber({ value, label, source, className }: StatNumberProps) {
  return (
    <figure className={cn('border-t border-paper-300 pt-6', className)}>
      <div className="stat-num">{value}</div>
      <figcaption className="mt-4 text-lg font-bold text-charcoal-500">
        {label}
      </figcaption>
      {source ? (
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-300">
          {source}
        </p>
      ) : null}
    </figure>
  );
}

/* ─── Image Plate ────────────────────────────────────────────────────── */
/**
 * A figure that can either carry a real/mockup image (`src`) or fall back
 * to a gray-to-green-tinted placeholder block. The `src` path is used for
 * pre-presentation mockups only; licensed photography replaces it before
 * launch per CLAUDE.md §11.
 */
type ImagePlateProps = {
  ratio?: 'square' | 'portrait' | 'landscape' | 'wide';
  src?: string;
  alt?: string;
  caption?: React.ReactNode;
  className?: string;
};

export function ImagePlate({
  ratio = 'landscape',
  src,
  alt,
  caption,
  className,
}: ImagePlateProps) {
  const aspect = {
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    wide: 'aspect-[16/9]',
  }[ratio];

  return (
    <figure className={cn('relative', className)}>
      <div
        className={cn(
          'image-plate relative w-full overflow-hidden',
          aspect
        )}
        aria-hidden={src ? undefined : 'true'}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt ?? ''}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        ) : null}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs font-medium text-charcoal-300">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
