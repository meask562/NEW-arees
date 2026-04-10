import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow } from '@/components/editorial/primitives';
import { MetricGrid } from '@/components/sections/metric-grid';
import { PendingNotice } from '@/components/sections/pending-notice';
import { committees, getCommitteeBySlug } from '@/data/committees';
import { isPending } from '@/data/types';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Committee Detail.
 */

type Props = { params: Promise<{ locale: string; slug: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export function generateStaticParams() {
  return committees.flatMap((c) =>
    ['ar', 'en'].map((locale) => ({ locale, slug: c.slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const c = getCommitteeBySlug(slug);
  if (!c) return {};
  return { title: locale === 'ar' ? c.name.ar : c.name.en };
}

export default async function CommitteeDetailPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  const committee = getCommitteeBySlug(slug);
  if (!committee) notFound();

  const summaryIsPending = isPending(committee.summary);
  const summaryText = isPending(committee.summary)
    ? isAr
      ? committee.summary.describe.ar
      : committee.summary.describe.en
    : isAr
      ? committee.summary.ar
      : committee.summary.en;

  return (
    <article>
      {/* ─── I · Article masthead ─────────────────────────────────────── */}
      <header className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-60"
        />
        <div className="container relative section-pad">
          <nav
            aria-label={isAr ? 'مسار التصفح' : 'Breadcrumb'}
            className="mb-10 flex items-baseline gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-charcoal-300"
          >
            <Link
              href="/committees"
              className="transition-colors hover:text-ink-500"
            >
              {isAr ? 'اللجان' : 'Committees'}
            </Link>
            <span>·</span>
            <span className="text-ink-500">
              {toArabicIndic(committee.order)}
            </span>
          </nav>

          <Eyebrow>
            {isAr
              ? `لجنة رقم ${toArabicIndic(committee.order)}`
              : `Committee No. ${toArabicIndic(committee.order)}`}
          </Eyebrow>

          <h1 className="hero-display mt-7">
            {isAr ? committee.name.ar : committee.name.en}
          </h1>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              {summaryIsPending ? (
                <PendingNotice describe={summaryText} />
              ) : (
                <p className="measure text-xl leading-relaxed text-charcoal-400">
                  {summaryText}
                </p>
              )}
            </div>
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-paper-300 bg-white p-6">
                <Eyebrow>
                  {isAr ? 'الفئة المستفيدة' : 'Beneficiary Group'}
                </Eyebrow>
                <p className="mt-4 text-lg font-semibold leading-relaxed text-charcoal-500">
                  {isAr
                    ? committee.beneficiaryGroup.ar
                    : committee.beneficiaryGroup.en}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* ─── II · Audited impact ──────────────────────────────────────── */}
      {committee.impactMetricId ? (
        <section className="container section-pad">
          <div className="mb-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠٢ — الأثر' : '02 — Impact'}</Eyebrow>
              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
                {isAr ? 'مقاييسُ مع مصدر' : 'Metrics with provenance'}
              </h2>
            </div>
            <p className="lg:col-span-8 measure text-base leading-relaxed text-charcoal-300">
              {isAr
                ? 'كلُّ مقياسٍ يُعرض هنا يحمل مصدرَه ومنهجيةَ عَدّه وتاريخَ تحقّقه، وفق سياسة النزاهة المعلوماتية. الفراغ أَولى من رقم بلا إسناد.'
                : 'Every metric shown here carries its source, methodology, and verification date, per the integrity policy. Emptiness is preferable to a figure without provenance.'}
            </p>
          </div>
          <MetricGrid locale={locale} ids={[committee.impactMetricId]} />
        </section>
      ) : null}

      {/* ─── III · Operational output ─────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>
                {isAr ? '٠٣ — المخرجات التشغيلية' : '03 — Operational Output'}
              </Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
                {isAr
                  ? 'البرامج · المبادرات · المشاريع'
                  : 'Programs · Initiatives · Projects'}
              </h2>
            </div>
          </div>

          <div className="grid gap-x-12 gap-y-16 md:grid-cols-3">
            {[
              {
                heading: isAr ? 'البرامج' : 'Programs',
                kicker: isAr ? 'مستدامة' : 'Sustained',
                items: committee.programs,
              },
              {
                heading: isAr ? 'المبادرات' : 'Initiatives',
                kicker: isAr ? 'موسمية' : 'Seasonal',
                items: committee.initiatives,
              },
              {
                heading: isAr ? 'المشاريع' : 'Projects',
                kicker: isAr ? 'رأسمالية' : 'Capital',
                items: committee.projects,
              },
            ].map((col) => (
              <div
                key={col.heading}
                className="rounded-2xl border border-paper-300 bg-white p-7"
              >
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  {col.kicker}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-charcoal-500">
                  {col.heading}
                </h3>
                {col.items.length > 0 ? (
                  <ul className="mt-6">
                    {col.items.map((item, i) => (
                      <li
                        key={item}
                        className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-b border-paper-300 py-3 last:border-b-0"
                      >
                        <span className="folio text-xs">
                          {toArabicIndic(i + 1)}
                        </span>
                        <span className="text-base font-semibold text-charcoal-500">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 text-sm italic text-charcoal-300">
                    {isAr ? '— لا يوجد حاليًا.' : '— None currently.'}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── IV · Return to index ─────────────────────────────────────── */}
      <section className="container py-16">
        <Link
          href="/committees"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-paper-300 bg-white px-6 text-sm font-semibold text-charcoal-500 transition-colors hover:border-ink-500 hover:text-ink-500"
        >
          {isAr ? '← العودة إلى فهرس اللجان' : '← Return to the table of committees'}
        </Link>
      </section>
    </article>
  );
}
