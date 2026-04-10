import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * V4 — Institutional Modern (Misk-style) form fields.
 * Soft-cornered inputs with a hairline gray border and a brand-green focus
 * ring. Labels sit above in a clean sentence-case sans.
 */

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'block h-12 w-full rounded-xl border border-paper-300 bg-white px-4 py-2 text-base text-charcoal-500 placeholder:text-charcoal-200 transition-all focus:border-ink-500 focus:outline-none focus:ring-4 focus:ring-ink-500/10 disabled:cursor-not-allowed disabled:opacity-50',
          'text-start',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'block min-h-[140px] w-full rounded-xl border border-paper-300 bg-white px-4 py-3 text-base leading-relaxed text-charcoal-500 placeholder:text-charcoal-200 transition-all focus:border-ink-500 focus:outline-none focus:ring-4 focus:ring-ink-500/10 disabled:cursor-not-allowed disabled:opacity-50',
      'text-start',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'mb-2 block text-sm font-semibold text-charcoal-500',
      className
    )}
    {...props}
  />
));
Label.displayName = 'Label';

export { Input, Textarea, Label };
