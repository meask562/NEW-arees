import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import {
  Eyebrow,
  ImagePlate,
  PullQuote,
} from '@/components/editorial/primitives';
import { hero, vision, mission } from '@/data/brand';
import { values } from '@/data/values';
import { goals } from '@/data/goals';
import { organization } from '@/data/organization';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) About page.
 * Pure white canvas, bold sans hierarchy, locked brand green accents.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function AboutPage({ params }: Props) {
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
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-70"
        />
        <div className="container relative section-pad">
          <Eyebrow>
            {isAr
              ? 'الفصل الأول · من نحن'
              : 'Chapter One · About the Foundation'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? hero.h1.ar : 'From Subsistence to Sufficiency.'}
          </h1>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <p className="measure text-xl leading-relaxed text-charcoal-400">
                {isAr ? hero.leadParagraph.ar : hero.leadParagraph.en}
              </p>
            </div>
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-paper-300 bg-white p-6">
                <p className="eyebrow">
                  {isAr ? 'الاعتماد الرسمي' : 'Official accreditation'}
                </p>
                <p className="mt-4 text-base leading-relaxed text-charcoal-500">
                  {isAr
                    ? `وقف سعودي مرخّص من ${organization.license.authority_ar} بتاريخ ${organization.license.dateHijri}، حاصل على شهادة ${organization.quality}.`
                    : `A Saudi waqf licensed by the ${organization.license.authority_en} on ${organization.license.dateHijri}, certified ${organization.quality}.`}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* ─── II · Doctrine: Vision + Mission ──────────────────────────── */}
      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{isAr ? '٠٢ — العقيدة' : '02 — Doctrine'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {isAr ? 'الرؤية والرسالة' : 'Vision & Mission'}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-10 md:grid-cols-2">
              <div className="rounded-2xl border border-paper-300 bg-paper-100 p-7">
                <Eyebrow>{isAr ? 'الرؤية' : 'Vision'}</Eyebrow>
                <p className="mt-5 text-xl font-medium leading-relaxed text-charcoal-500">
                  {isAr ? vision.ar : vision.en}
                </p>
              </div>
              <div className="rounded-2xl border border-paper-300 bg-paper-100 p-7">
                <Eyebrow>{isAr ? 'الرسالة' : 'Mission'}</Eyebrow>
                <p className="mt-5 text-xl font-medium leading-relaxed text-charcoal-500">
                  {isAr ? mission.ar : mission.en}
                </p>
              </div>
            </div>

            <div className="mt-16">
              <PullQuote
                attribution={
                  isAr
                    ? 'ختام رسالة المؤسسة'
                    : 'Closing line of the foundation\u2019s mission'
                }
              >
                {isAr
                  ? 'مِنَ الكَفافِ ← الكَفاءَة.'
                  : 'From Subsistence to Sufficiency.'}
              </PullQuote>
            </div>
          </div>
        </div>
      </section>

      {/* ─── III · The Seven Values ───────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠٣ — القيم' : '03 — Values'}</Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
                {isAr
                  ? 'سبعُ قيمٍ بترتيبٍ ثابت.'
                  : 'Seven values, in fixed order.'}
              </h2>
              <p className="measure mt-6 text-base leading-relaxed text-charcoal-300">
                {isAr
                  ? 'الترتيب مقصود — لا يُعاد ترتيب القيم لأي اعتبار تصميمي.'
                  : 'The order is intentional — values are never re-shuffled for design reasons.'}
              </p>
            </div>
          </div>

          <ol className="grid gap-x-12 md:grid-cols-2">
            {values.map((v, i) => (
              <li
                key={v.id}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-paper-300 py-8"
              >
                <span className="folio pt-1 text-base">
                  {toArabicIndic(i + 1)}
                </span>
                <div>
                  <h3 className="text-2xl font-bold leading-snug tracking-tight text-charcoal-500">
                    {isAr ? v.title.ar : v.title.en}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-charcoal-300">
                    {isAr ? v.description.ar : v.description.en}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── IV · The Eight Objectives ────────────────────────────────── */}
      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{isAr ? '٠٤ — الأهداف' : '04 — Objectives'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {isAr
                ? 'ثمانيةُ أهدافٍ بترقيمٍ رسمي.'
                : 'Eight objectives, formally numbered.'}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal-300">
              {isAr
                ? 'الترقيم من ١ إلى ٨ كما ورد في الوثيقة التأسيسية. ما يُعرض هنا تصحيحٌ للترقيم المبعثر في النسخة السابقة من الموقع.'
                : 'Numbered 1\u20138 exactly as listed in the founding document. This corrects the scrambled numbering shown in the previous site.'}
            </p>
          </div>

          <ol className="lg:col-span-8">
            {goals.map((g) => (
              <li
                key={g.index}
                className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-t border-paper-300 py-7 first:border-t-0"
              >
                <span className="folio text-base">
                  {toArabicIndic(g.index)}
                </span>
                <p className="text-xl font-semibold leading-snug text-charcoal-500">
                  {isAr ? g.text.ar : g.text.en}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── V · A plate (atmosphere break) ───────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠٥ — موضع' : '05 — Place'}</Eyebrow>
              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
                {isAr ? 'الرياض · حي البديعة' : 'Riyadh · Al-Badiah'}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-charcoal-300">
                {isAr
                  ? 'مقرّ المؤسسة في حي البديعة، شارع سليمان بن علي المشرف. صور الموقع الرسمية قيد الإعداد.'
                  : 'The foundation\u2019s headquarters in Al-Badiah district, Sulaiman bin Ali Al-Mushref Street. Official imagery in preparation.'}
              </p>
            </div>
            <div className="lg:col-span-8">
              <ImagePlate
                ratio="wide"
                src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=80"
                alt={isAr ? 'مشهد من الرياض' : 'A view of Riyadh'}
                caption={
                  isAr
                    ? 'صورة المقر — mockup مؤقتة قبل وصول الصورة المرخّصة.'
                    : 'Headquarters photograph \u2014 mockup imagery pending licensed replacement.'
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── VI · Imprint (dark ink panel) ────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink-deep text-white">
        <div className="container relative section-pad">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/70">
            {isAr ? '٠٦ — الحقائق السريعة' : '06 — Imprint'}
          </p>
          <h2 className="mt-8 max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {isAr
              ? 'حقائقُ موثّقةٌ عن المؤسسة'
              : 'Verified facts about the institution'}
          </h2>

          <dl className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-4">
            {[
              {
                k: isAr ? 'الترخيص' : 'License',
                v: isAr
                  ? organization.license.authority_ar
                  : organization.license.authority_en,
                v2: organization.license.dateHijri,
              },
              {
                k: isAr ? 'الجودة' : 'Quality',
                v: organization.quality,
                v2: isAr ? 'منظومة معتمدة' : 'Certified standard',
              },
              {
                k: isAr ? 'التأسيس' : 'Founded',
                v: organization.foundedHijri,
                v2: `${organization.foundedGregorian} ${isAr ? 'م' : 'CE'}`,
              },
              {
                k: isAr ? 'المقر' : 'Headquarters',
                v: isAr ? organization.address.ar : organization.address.en,
                v2: '',
              },
            ].map((f) => (
              <div key={f.k} className="border-t border-white/20 pt-6">
                <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-white/60">
                  {f.k}
                </dt>
                <dd className="mt-4 text-lg font-bold leading-snug text-white">
                  {f.v}
                </dd>
                {f.v2 ? (
                  <dd className="mt-1 text-sm text-white/70">{f.v2}</dd>
                ) : null}
              </div>
            ))}
          </dl>

          <div className="mt-16 flex flex-wrap gap-4">
            <Link
              href="/about/governance"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 bg-transparent px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {isAr ? 'الحوكمة ومجلس النظارة ←' : 'Governance & Board →'}
            </Link>
            <Link
              href="/about/reports"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 bg-transparent px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {isAr ? 'التقارير السنوية ←' : 'Annual Reports →'}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
