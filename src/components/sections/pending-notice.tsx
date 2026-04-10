import { cn } from '@/lib/utils';

type PendingNoticeProps = {
  /** وصف الحقل المفقود — يُعرض للزائر بصراحة. */
  describe: string;
  className?: string;
};

/**
 * V4 — Institutional Modern (Misk-style) pending notice.
 * A soft green-tinted chip-style card with a hairline border. Transparent
 * about what is pending; no placeholder content.
 */
export function PendingNotice({ describe, className }: PendingNoticeProps) {
  return (
    <aside
      role="status"
      className={cn(
        'rounded-2xl border border-ink-500/20 bg-ink-50 px-7 py-6',
        className
      )}
    >
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-600">
        قيد التحديث · Pending
      </p>
      <p className="mt-3 text-lg font-bold leading-snug text-charcoal-500">
        قيد التحديث من الإدارة
      </p>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-300">
        {describe}
      </p>
    </aside>
  );
}
