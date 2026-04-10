'use client';

import * as React from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Menu, X, ChevronDown } from 'lucide-react';
import { mainNav, type NavItem } from '@/data/navigation';
import { LanguageSwitcher } from './language-switcher';
import { AreesMark } from '@/components/brand/arees-mark';
import type { Locale } from '@/data/types';

function labelFor(item: NavItem, locale: Locale) {
  return locale === 'ar' ? item.label_ar : item.label_en;
}

/**
 * V4 — Institutional Modern (Misk-style) site header
 * ---------------------------------------------------------------------------
 * A crisp white sticky bar with a subtle hairline border. Wordmark on the
 * start side, horizontal nav in the middle, language switcher + green pill
 * CTA on the end side. No gradient, no backdrop blur, no animated chrome.
 */
export function SiteHeader() {
  const locale = useLocale() as Locale;
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-white transition-[border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-b border-paper-300 shadow-soft'
          : 'border-b border-transparent'
      }`}
    >
      <div className="container flex h-16 items-center gap-6 lg:h-20">
        {/* Wordmark */}
        <Link
          href="/"
          aria-label={
            locale === 'ar'
              ? 'مؤسسة أريس الوقفية'
              : 'Arees Waqf Foundation'
          }
          className="flex items-center gap-3"
        >
          <AreesMark className="h-11 w-11 shrink-0 text-ink-500" />
          <span className="leading-none">
            <span className="block text-[1.0625rem] font-bold tracking-tight text-charcoal-500">
              {locale === 'ar' ? 'مؤسسة أريس الوقفية' : 'Arees Waqf'}
            </span>
            <span className="mt-0.5 block text-[0.625rem] font-medium uppercase tracking-[0.18em] text-charcoal-300">
              {locale === 'ar' ? 'منذ ١٤٣٧هـ' : 'Since 1437H'}
            </span>
          </span>
        </Link>

        {/* Primary nav — center */}
        <nav
          className="hidden flex-1 lg:block"
          aria-label={
            locale === 'ar' ? 'القائمة الرئيسية' : 'Primary navigation'
          }
        >
          <ul className="flex items-center justify-center gap-0">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href as never}
                  className="inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.875rem] font-medium text-charcoal-400 transition-colors hover:bg-paper-200 hover:text-charcoal-500"
                >
                  {labelFor(item, locale)}
                  {item.children ? (
                    <ChevronDown
                      className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
                {item.children ? (
                  <div className="invisible absolute inset-inline-start-0 top-full z-30 min-w-64 translate-y-1 rounded-2xl border border-paper-300 bg-white p-2 opacity-0 shadow-card transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href as never}
                            className="block rounded-xl px-4 py-3 text-sm text-charcoal-400 transition-colors hover:bg-paper-200 hover:text-ink-500"
                          >
                            {labelFor(child, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        {/* Right rail */}
        <div className="ms-auto flex items-center gap-2 lg:gap-3">
          <LanguageSwitcher />
          <Link
            href="/donate"
            className="hidden lg:inline-flex h-11 items-center rounded-full bg-ink-500 px-6 text-[0.875rem] font-semibold text-white shadow-soft transition-all hover:bg-ink-600 hover:shadow-card"
          >
            {locale === 'ar' ? 'تبرَّع الآن' : 'Donate'}
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal-500 hover:bg-paper-200 lg:hidden"
            aria-label={locale === 'ar' ? 'القائمة' : 'Menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div className="lg:hidden border-t border-paper-300 bg-white">
          <nav className="container py-6" aria-label="Mobile">
            <ul className="flex flex-col">
              {mainNav.map((item) => (
                <li
                  key={item.href}
                  className="border-b border-paper-300 last:border-0"
                >
                  <Link
                    href={item.href as never}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-lg font-semibold text-charcoal-500"
                  >
                    {labelFor(item, locale)}
                  </Link>
                  {item.children ? (
                    <ul className="ms-4 pb-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href as never}
                            onClick={() => setOpen(false)}
                            className="block py-2 text-sm text-charcoal-300"
                          >
                            — {labelFor(child, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
              <li className="pt-6">
                <Link
                  href="/donate"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 items-center rounded-full bg-ink-500 px-7 text-sm font-semibold text-white shadow-soft"
                >
                  {locale === 'ar' ? 'تبرَّع الآن' : 'Donate'}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
