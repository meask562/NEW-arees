import { setRequestLocale } from 'next-intl/server';
import { Eyebrow } from '@/components/editorial/primitives';
import { partners } from '@/data/partners';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Partners Index.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function PartnersPage({ params }: Props) {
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
            {isAr ? 'الفصل الثامن · الشركاء' : 'Chapter Eight · Partners'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr
              ? 'تسعةُ شركاءَ مُعلنون.'
              : 'Nine declared partners.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'قائمة الشركاء التسعة المعلنين رسميًا من المؤسسة. لا نعرض شعارات أو أسماء غير موثّقة.'
              : 'The nine partners officially declared by the foundation. No undocumented logos or names are displayed.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <ol className="grid gap-x-12 md:grid-cols-2">
          {partners.map((p, i) => (
            <li
              key={p.id}
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-t border-paper-300 py-7 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
            >
              <span className="folio text-base">{toArabicIndic(i + 1)}</span>
              <p className="text-xl font-bold leading-snug tracking-tight text-charcoal-500">
                {isAr ? p.name_ar : p.name_en}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
