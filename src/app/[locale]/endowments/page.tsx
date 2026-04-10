import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow, ImagePlate } from '@/components/editorial/primitives';
import { PendingNotice } from '@/components/sections/pending-notice';
import { endowments, roumah } from '@/data/endowments';
import { isPending } from '@/data/types';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Endowments Index.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function EndowmentsIndexPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  return (
    <article>
      {/* ─── Header ───────────────────────────────────────────────── */}
      <header className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-60"
        />
        <div className="container relative section-pad">
          <Eyebrow>
            {isAr ? 'الفصل الرابع · الأوقاف' : 'Chapter Four · Endowments'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? 'تسعةُ صناديقَ وقفية.' : 'Nine endowment funds.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'الأوقاف صناديقُ تمويلٍ مستقلة تعمل وفق شروط الواقفين. تختلف تمامًا عن اللجان التشغيلية الإحدى عشرة — هذه مصادرُ تمويل، وتلك وحداتُ تنفيذ.'
              : 'Endowments are independent funding vehicles governed by endower conditions. They are entirely distinct from the eleven operational committees — these are funding sources, those are delivery units.'}
          </p>
        </div>
      </header>

      {/* ─── Roumah (subordinate division) ────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠١ — قسمٌ تابع' : '01 — A division'}</Eyebrow>
              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
                {isAr ? roumah.name.ar : roumah.name.en}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-300">
                {isAr ? roumah.parentRelation.ar : roumah.parentRelation.en}
              </p>
            </div>
            <div className="lg:col-span-8">
              <Link
                href="/endowments/roumah"
                className="group block rounded-3xl border border-paper-300 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ink-500/40 hover:shadow-card"
              >
                <ImagePlate
                  ratio="wide"
                  src="https://images.unsplash.com/photo-1591122947157-26bad3a117d2?auto=format&fit=crop&w=1400&q=80"
                  alt={isAr ? 'صورة تمثيلية لأوقاف رومه' : 'Representative imagery for Roumah'}
                />
                <p className="mt-8 text-lg leading-relaxed text-charcoal-500">
                  {isAr ? roumah.summary.ar : roumah.summary.en}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition-colors group-hover:text-ink-600">
                  {isAr ? 'تفاصيل القسم ←' : 'Division details →'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The nine funds (pending) ─────────────────────────────── */}
      <section className="container section-pad">
        <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{isAr ? '٠٢ — الصناديق' : '02 — The funds'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {isAr ? 'الصناديقُ التسعة' : 'The nine funds'}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <PendingNotice
              describe={
                isAr
                  ? 'أسماء الصناديق الوقفية التسعة وشروط الواقفين قيد التحديث من الإدارة. لن نعرض أي اسم دون توثيق رسمي.'
                  : 'The names and endower conditions of the nine endowment funds are pending from administration. No name will be displayed without official documentation.'
              }
            />
          </div>
        </div>

        <ol className="grid gap-x-12 md:grid-cols-2">
          {endowments.map((e, i) => {
            const nameText = isPending(e.name)
              ? isAr
                ? e.name.describe.ar
                : e.name.describe.en
              : isAr
              ? e.name.ar
              : e.name.en;
            return (
              <li
                key={e.slug}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-paper-300 py-8"
              >
                <span className="folio pt-1 text-base">
                  {toArabicIndic(i + 1)}
                </span>
                <div>
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    {isAr ? 'قيد التحديث' : 'Pending'}
                  </p>
                  <h3 className="mt-3 text-base font-bold leading-snug text-charcoal-500">
                    {nameText}
                  </h3>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </article>
  );
}
