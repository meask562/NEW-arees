import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow, ImagePlate } from '@/components/editorial/primitives';
import { roumah } from '@/data/endowments';
import { stores } from '@/data/stores';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Roumah division page.
 */

type Props = { params: Promise<{ locale: string }> };

export default async function RoumahPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  const dukkan = stores.find((s) => s.slug === roumah.linkedStore);

  return (
    <article>
      {/* ─── Header ───────────────────────────────────────────────── */}
      <header className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-60"
        />
        <div className="container relative section-pad">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-300">
            <Link href="/endowments" className="transition-colors hover:text-ink-500">
              {isAr ? 'الأوقاف' : 'Endowments'}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-charcoal-500">
              {isAr ? roumah.name.ar : roumah.name.en}
            </span>
          </div>

          <Eyebrow className="mt-8">
            {isAr ? 'قسمٌ تابع لأريس' : 'A division of Arees'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? roumah.name.ar : roumah.name.en}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr ? roumah.parentRelation.ar : roumah.parentRelation.en}
          </p>
        </div>
      </header>

      {/* ─── Hero plate ───────────────────────────────────────────── */}
      <section className="container section-pad pt-0">
        <ImagePlate
          ratio="wide"
          src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=80"
          alt={isAr ? 'مشهد من المجتمع' : 'Community scene'}
          caption={
            isAr
              ? 'صورة mockup مؤقتة قبل وصول الصور المرخّصة لأوقاف رومه.'
              : 'Mockup imagery pending licensed replacement from the Roumah team.'
          }
        />
      </section>

      {/* ─── About ────────────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠١ — عن رومه' : '01 — About Roumah'}</Eyebrow>
              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
                {isAr ? 'قسمٌ داخلي' : 'An internal division'}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-charcoal-500">
                {isAr ? roumah.summary.ar : roumah.summary.en}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Linked programs ──────────────────────────────────────── */}
      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{isAr ? '٠٢ — البرامج' : '02 — Programs'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {isAr ? 'البرامجُ المرتبطة' : 'Linked programs'}
            </h2>
          </div>
          <ul className="lg:col-span-8">
            {roumah.linkedPrograms.map((p, i) => (
              <li
                key={p}
                className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-t border-paper-300 py-7 first:border-t-0"
              >
                <span className="folio text-base">
                  {i
                    .toString()
                    .padStart(2, '0')
                    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}
                </span>
                <p className="text-xl font-semibold leading-snug text-charcoal-500">
                  {p}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── Commercial arm (store) ───────────────────────────────── */}
      {dukkan ? (
        <section className="border-t border-paper-300 bg-paper-100">
          <div className="container section-pad">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Eyebrow>{isAr ? '٠٣ — الذراعُ التجاري' : '03 — Commercial arm'}</Eyebrow>
                <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
                  {isAr ? dukkan.name.ar : dukkan.name.en}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <div className="rounded-3xl border border-paper-300 bg-white p-8">
                  <ImagePlate
                    ratio="landscape"
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80"
                    alt={isAr ? 'سوق محلي' : 'Local market'}
                  />
                  <p className="mt-8 text-base leading-relaxed text-charcoal-500">
                    {isAr ? dukkan.role.ar : dukkan.role.en}
                  </p>
                  <p className="mt-6 rounded-xl bg-ink-50 px-5 py-4 text-sm leading-relaxed text-ink-600">
                    <span className="font-bold">
                      {isAr ? 'مصير الريع: ' : 'Revenue flow: '}
                    </span>
                    {isAr
                      ? dukkan.revenueDestination.ar
                      : dukkan.revenueDestination.en}
                  </p>
                  <Link
                    href={`/stores/${dukkan.slug}` as never}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-ink-500/30 bg-ink-50 px-5 text-sm font-semibold text-ink-600 transition-colors hover:border-ink-500 hover:bg-ink-100"
                  >
                    {isAr ? 'تفاصيل المتجر ←' : 'Store details →'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
