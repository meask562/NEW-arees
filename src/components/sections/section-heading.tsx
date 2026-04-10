import * as React from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: 'h2' | 'h3';
  align?: 'start' | 'center';
  className?: string;
};

/**
 * V4 — Institutional Modern (Misk-style) section heading.
 * Eyebrow with a green accent bar → bold sans display title → optional
 * measure-bound description. Lives on a pure white canvas with generous
 * breathing room.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = 'h2',
  align = 'start',
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div
      className={cn(
        'mb-16',
        isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl',
        className
      )}
    >
      {eyebrow ? <p className="eyebrow mb-6">{eyebrow}</p> : null}
      <Tag className="text-4xl font-bold leading-[1.1] tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            'mt-6 text-lg leading-relaxed text-charcoal-300',
            !isCenter && 'measure'
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
