'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';

/**
 * V2 — Editorial language toggle. No icon, just the language word in
 * editorial small caps. Switches between current and other locale.
 */
export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const other = locale === 'ar' ? 'en' : 'ar';
  const label = other === 'ar' ? 'العربية' : 'English';

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: other })}
      className="flex h-11 items-center px-3 text-[0.8125rem] font-medium tracking-wide text-charcoal-400 transition-colors hover:text-ink-700"
      aria-label={`Switch to ${label}`}
    >
      {label}
    </button>
  );
}
