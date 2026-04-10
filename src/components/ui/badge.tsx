import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * V4 — Institutional Modern (Misk-style) badge.
 * Pill-shaped chip used as a subtle category or eyebrow signal. On Arabic,
 * tracking tightens and uppercase is dropped.
 */
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors [html[dir='rtl']_&]:tracking-[0.04em] [html[dir='rtl']_&]:normal-case [html[dir='rtl']_&]:text-xs",
  {
    variants: {
      variant: {
        // Solid brand green
        default:
          'border-ink-500 bg-ink-500 text-white',
        // Soft green chip
        secondary:
          'border-ink-100 bg-ink-50 text-ink-600',
        // Hairline neutral
        outline:
          'border-paper-300 bg-white text-charcoal-400',
        // Deep green outline — replaces legacy "gold" naming
        gold:
          'border-ink-500/50 bg-ink-50 text-ink-600',
        // Pending state
        pending:
          'border-warning/50 bg-warning/10 text-warning',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
