import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow } from '@/components/editorial/primitives';
import { committees } from '@/data/committees';
import { isPending } from '@/data/types';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Committees Index.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function CommitteesIndexPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  return (
    <article>
      {/* ─── I · Masthead ─────────────────────────────────────────────── */}
      <header className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-60"
        />
        <div className="container relative section-pad">
          <Eyebrow>
            {isAr
              ? 'الفصل الثاني · اللجان الإحدى عشرة'
              : 'Chapter Two · The Eleven Committees'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr
              ? 'إحدى عشرةَ لجنةً متخصصة.'
              : 'Eleven specialized committees.'}
          </h1>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <p className="measure text-xl leading-relaxed text-charcoal-400 lg:col-span-8">
              {isAr
                ? 'كلُّ لجنةٍ وحدةٌ تشغيلية تنفّذ برامج ومبادرات لفئة محددة من المستفيدين. اللجان (١١) كيانٌ مختلفٌ تمامًا عن الأوقاف (٩) الواردة في فصلٍ لاحق.'
                : 'Each committee is an operational unit running programs and initiatives for a defined beneficiary group. The eleven committees are entirely distinct from the nine endowment funds described in a later chapter.'}
            </p>
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-paper-300 bg-white p-6">
                <Eyebrow>
                  {isAr ? 'سياسة النزاهة' : 'Information Integrity'}
                </Eyebrow>
                <p className="mt-4 text-base font-medium leading-relaxed text-charcoal-500">
                  {isAr
                    ? 'لا تُعرض لجنةٌ بدون مقياسِ أثرٍ مُسنَدٍ لمصدرٍ وتاريخ.'
                    : 'No committee is shown without an impact metric tied to a source and date.'}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* ─── II · Index ───────────────────────────────────────────────── */}
      <section className="container section-pad">
        <div className="mb-14 flex items-baseline justify-between border-b border-paper-300 pb-5">
          <Eyebrow>{isAr ? 'فهرس اللجان' : 'Index of committees'}</Eyebrow>
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-charcoal-300">
            {isAr ? '١١ مدخلًا' : '11 entries'}
          </span>
        </div>

        <ol>
          {committees.map((c) => {
            const summaryText = isPending(c.summary)
              ? isAr
                ? c.summary.describe.ar
                : c.summary.describe.en
              : isAr
                ? c.summary.ar
                : c.summary.en;
            return (
              <li
                key={c.slug}
                className="border-t border-paper-300 first:border-t-0"
              >
                <Link
                  href={`/committees/${c.slug}` as never}
                  className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-6 py-9 md:gap-x-12"
                >
                  <span className="folio pt-2 text-base transition-colors md:text-lg">
                    {toArabicIndic(c.order)}
                  </span>

                  <div className="min-w-0">
                    <h2 className="text-2xl font-bold leading-snug tracking-tight text-charcoal-500 transition-colors group-hover:text-ink-500 md:text-3xl">
                      {isAr ? c.name.ar : c.name.en}
                    </h2>
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-charcoal-300">
                      {summaryText}
                    </p>
                    <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-charcoal-300">
                      {isAr ? 'الفئة المستفيدة · ' : 'Beneficiary · '}
                      <span className="text-ink-500">
                        {isAr ? c.beneficiaryGroup.ar : c.beneficiaryGroup.en}
                      </span>
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden self-center text-xl text-charcoal-200 transition-all group-hover:text-ink-500 md:inline rtl:rotate-180"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </article>
  );
}
