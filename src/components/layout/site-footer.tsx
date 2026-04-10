import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { organization } from '@/data/organization';
import { AreesMark } from '@/components/brand/arees-mark';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) footer
 * ---------------------------------------------------------------------------
 * A crisp white-then-deep-green structure. A calm preamble in white with the
 * brand wordmark, then a deep-ink panel holds the structured institutional
 * grid. No gold accents — the brand green is the only color beyond near-black.
 */
export function SiteFooter() {
  const locale = useLocale() as Locale;
  const isAr = locale === 'ar';
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32">
      {/* Preamble — white, generous */}
      <div className="border-t border-paper-300 bg-white">
        <div className="container py-24 md:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="mb-8 flex items-center gap-5">
                <AreesMark className="h-16 w-16 text-ink-500" />
                <div className="leading-none">
                  <p className="text-xl font-bold tracking-tight text-charcoal-500">
                    {isAr ? 'مؤسسة أريس الوقفية' : 'Arees Waqf Foundation'}
                  </p>
                  <p className="mt-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    {isAr ? 'منذ ١٤٣٧هـ' : 'Since 1437H'}
                  </p>
                </div>
              </div>
              <p className="eyebrow">
                {isAr ? 'مؤسسة أريس الوقفية' : 'Arees Waqf Foundation'}
              </p>
              <h2 className="mt-6 max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-charcoal-500 md:text-7xl">
                {isAr
                  ? 'مِن الكَفاف إلى الكَفاءة.'
                  : 'From Subsistence to Sufficiency.'}
              </h2>
              <p className="measure mt-8 text-lg leading-relaxed text-charcoal-300">
                {isAr
                  ? 'وقفٌ سعودي مرخَّص، يحرص على أن لا يُعرض في صفحاته رقمٌ ولا اسمٌ دون توثيقٍ مكتوب.'
                  : 'A licensed Saudi waqf, committed to publishing no number and no name without documented sourcing.'}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/donate"
                  className="inline-flex h-12 items-center rounded-full bg-ink-500 px-7 text-sm font-semibold text-white shadow-soft transition-all hover:bg-ink-600 hover:shadow-card"
                >
                  {isAr ? 'تبرَّع الآن' : 'Donate now'}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center rounded-full border border-paper-300 bg-white px-7 text-sm font-semibold text-charcoal-500 transition-colors hover:border-ink-500 hover:text-ink-500"
                >
                  {isAr ? 'تواصل معنا' : 'Contact us'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-9">
              <div className="rounded-3xl border border-paper-300 bg-paper-100 p-8">
                <p className="eyebrow">{isAr ? 'المقر' : 'Headquarters'}</p>
                <p className="mt-5 text-lg font-semibold text-charcoal-500">
                  {isAr ? organization.legalName.ar : organization.legalName.en}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-300">
                  {isAr ? organization.address.ar : organization.address.en}
                </p>
                <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-xs text-charcoal-300">
                  <dt className="font-semibold uppercase tracking-[0.14em] text-charcoal-200">
                    {isAr ? 'الترخيص' : 'License'}
                  </dt>
                  <dd className="text-charcoal-400">
                    {organization.license.dateHijri}
                  </dd>
                  <dt className="font-semibold uppercase tracking-[0.14em] text-charcoal-200">
                    {isAr ? 'الجودة' : 'Quality'}
                  </dt>
                  <dd className="text-charcoal-400">ISO 9001:2015</dd>
                  <dt className="font-semibold uppercase tracking-[0.14em] text-charcoal-200">
                    {isAr ? 'التأسيس' : 'Founded'}
                  </dt>
                  <dd className="text-charcoal-400">
                    {organization.foundedHijri} · {organization.foundedGregorian}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structured grid — deep ink panel */}
      <div className="bg-charcoal-500 text-white">
        <div className="container py-20">
          <div className="grid gap-12 md:grid-cols-12">
            {/* Correspondence */}
            <div className="md:col-span-4">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper-400">
                {isAr ? 'المراسلة' : 'Correspondence'}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/90">
                {organization.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone}`}
                      dir="ltr"
                      className="transition-colors hover:text-ink-200"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${organization.email}`}
                    dir="ltr"
                    className="transition-colors hover:text-ink-200"
                  >
                    {organization.email}
                  </a>
                </li>
              </ul>

              <ul className="mt-8 flex gap-5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-paper-400">
                <li>
                  <a
                    href={organization.social.twitter}
                    className="transition-colors hover:text-white"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href={organization.social.instagram}
                    className="transition-colors hover:text-white"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={organization.social.snapchat}
                    className="transition-colors hover:text-white"
                  >
                    Snapchat
                  </a>
                </li>
              </ul>
            </div>

            {/* Index */}
            <div className="md:col-span-8">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper-400">
                {isAr ? 'فهرس الموقع' : 'Sitemap'}
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-white/90 md:grid-cols-4">
                {[
                  { href: '/about', ar: 'من نحن', en: 'About' },
                  { href: '/about/governance', ar: 'الحوكمة', en: 'Governance' },
                  { href: '/about/reports', ar: 'التقارير', en: 'Reports' },
                  { href: '/committees', ar: 'اللجان', en: 'Committees' },
                  { href: '/programs', ar: 'البرامج', en: 'Programs' },
                  { href: '/initiatives', ar: 'المبادرات', en: 'Initiatives' },
                  { href: '/endowments', ar: 'الأوقاف', en: 'Endowments' },
                  { href: '/stores', ar: 'المتاجر', en: 'Stores' },
                  { href: '/news', ar: 'الأخبار', en: 'News' },
                  { href: '/partners', ar: 'الشركاء', en: 'Partners' },
                  { href: '/donate', ar: 'تبرَّع', en: 'Donate' },
                  { href: '/volunteer', ar: 'تطوَّع', en: 'Volunteer' },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href as never}
                      className="transition-colors hover:text-ink-200"
                    >
                      {isAr ? l.ar : l.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom imprint */}
        <div className="border-t border-white/10">
          <div className="container flex flex-col items-center justify-between gap-3 py-6 text-[0.6875rem] uppercase tracking-[0.16em] text-paper-400 md:flex-row">
            <p>
              © {year} ·{' '}
              {isAr ? organization.legalName.ar : organization.legalName.en}
            </p>
            <p>
              {isAr ? 'الإصدار الرابع · مؤسسي حديث' : 'Fourth Edition · Institutional Modern'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
