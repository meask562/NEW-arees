import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow } from '@/components/editorial/primitives';
import { initiatives } from '@/data/programs';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Initiatives Index.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function InitiativesIndexPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  return (
    <article>
      <header className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-60"
        />
        <div className="container relative section-pad">
          <Eyebrow>
            {isAr ? 'الفصل الثالث · المبادرات' : 'Chapter Three · Initiatives'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr
              ? 'مبادراتٌ موسمية.'
              : 'Seasonal initiatives.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'مبادراتٌ مؤقتة أو موسمية تستهدف فُرصَ أثرٍ محدّدة بتوقيتٍ ومكانٍ مُعيَّنَين — كلٌّ منها مرتبطة باللجنة المنفِّذة.'
              : 'Time-bound, seasonal initiatives targeting defined impact opportunities — each linked to its executing committee.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <ol className="grid gap-x-12 md:grid-cols-2">
          {initiatives.map((p, i) => (
            <li key={`${p.committeeSlug}-${p.name}`} className="border-t border-paper-300">
              <Link
                href={`/committees/${p.committeeSlug}` as never}
                className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 py-7 transition-colors"
              >
                <span className="folio text-base">{toArabicIndic(i + 1)}</span>
                <div>
                  <h2 className="text-xl font-bold leading-snug tracking-tight text-charcoal-500 transition-colors group-hover:text-ink-500 md:text-2xl">
                    {p.name}
                  </h2>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                    {isAr ? 'اللجنة: ' : 'Committee: '}
                    <span className="text-charcoal-300 normal-case tracking-normal">
                      {isAr ? p.committeeName.ar : p.committeeName.en}
                    </span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
