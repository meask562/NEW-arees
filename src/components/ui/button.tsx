import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * V4 — Institutional Modern (Misk-style) buttons.
 * Pill-shaped. Solid brand green for primary, hairline neutral outline for
 * secondary. Confident shadow lift on hover.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        // Primary — solid locked brand green
        default:
          'bg-ink-500 text-white shadow-soft hover:bg-ink-600 hover:shadow-card active:scale-[0.98]',
        // Secondary — soft gray pill
        secondary:
          'bg-paper-200 text-charcoal-500 hover:bg-paper-300',
        // Outline — hairline neutral
        outline:
          'border border-paper-300 bg-white text-charcoal-500 hover:border-ink-500 hover:text-ink-500',
        // Ghost — text only
        ghost:
          'text-charcoal-400 hover:bg-paper-200 hover:text-charcoal-500',
        // Link — inline text link, no pill
        link:
          'h-auto rounded-none px-0 text-ink-500 underline underline-offset-4 decoration-1 hover:decoration-2',
        // Destructive
        destructive:
          'bg-error text-white hover:opacity-90',
      },
      size: {
        default: 'h-11 px-6',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-13 min-h-[3.25rem] px-8 text-[0.9375rem]',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
