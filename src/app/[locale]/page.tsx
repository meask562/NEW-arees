import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { MetricGrid } from '@/components/sections/metric-grid';
import { PendingNotice } from '@/components/sections/pending-notice';
import {
  StatConstellation,
  WeeklyBriefing,
} from '@/components/sections/stat-constellation';
import {
  Eyebrow,
  ImagePlate,
  PullQuote,
} from '@/components/editorial/primitives';
import { hero, mission, vision } from '@/data/brand';
import { committees } from '@/data/committees';
import { stores } from '@/data/stores';
import { partners } from '@/data/partners';
import { organization } from '@/data/organization';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) home page.
 * Pure white canvas, bold sans hierarchy, hairline dividers, and a single
 * locked brand green. No gold, no grain, no carousels.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number): string =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function HomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const ar = locale === 'ar';

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────────
          I — HERO
          Pure white canvas with a faint green radial. The headline carries
          the entire weight; a portrait plate anchors the right rail.
         ───────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-70"
        />
        <div className="container relative section-pad">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
            {/* Headline column */}
            <div className="lg:col-span-8">
              <Eyebrow>
                {ar
                  ? 'مؤسسة أريس الوقفية · منذ ١٤٣٧هـ'
                  : 'Arees Waqf Foundation · Since 1437H'}
              </Eyebrow>
              <h1 className="hero-display mt-7">
                {ar ? (
                  <>
                    مِنَ الكَفافِ{' '}
                    <span className="inline-block text-ink-500">←</span>{' '}
                    <br className="hidden md:block" />
                    إلى الكَفاءَة.
                  </>
                ) : (
                  <>
                    From Subsistence
                    <br className="hidden md:block" /> to{' '}
                    <span className="text-ink-500">Sufficiency.</span>
                  </>
                )}
              </h1>

              <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
                {ar ? hero.leadParagraph.ar : hero.leadParagraph.en}
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <Button asChild size="lg">
                  <Link href="/donate">
                    {ar ? 'تبرَّع للمؤسسة' : 'Make a contribution'}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/committees">
                    {ar ? 'تصفَّح اللجان الإحدى عشرة' : 'Explore the committees'}
                  </Link>
                </Button>
              </div>

              <dl className="mt-16 grid max-w-xl grid-cols-3 gap-x-8 gap-y-2 border-t border-paper-300 pt-8">
                <div>
                  <dt className="eyebrow">{ar ? 'الترخيص' : 'License'}</dt>
                  <dd className="mt-3 text-base font-bold text-charcoal-500">
                    {organization.license.dateHijri}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">{ar ? 'الجودة' : 'Quality'}</dt>
                  <dd className="mt-3 text-base font-bold text-charcoal-500">
                    ISO 9001:2015
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">{ar ? 'المقر' : 'HQ'}</dt>
                  <dd className="mt-3 text-base font-bold text-charcoal-500">
                    {ar ? 'الرياض' : 'Riyadh'}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Portrait plate */}
            <aside className="lg:col-span-4">
              <ImagePlate
                ratio="portrait"
                src="https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=900&q=80"
                alt={ar ? 'منظر من الرياض' : 'A view of Riyadh'}
                caption={
                  ar
                    ? 'مشهد من حي البديعة — صورة mockup مؤقتة قبل وصول الصورة المرخّصة.'
                    : 'A view of Al-Badiah district — mockup imagery pending licensed replacement.'
                }
              />
              <div className="mt-8 rounded-2xl border border-paper-300 bg-white p-6">
                <p className="eyebrow">
                  {ar ? 'الرؤية المؤسسية' : 'Institutional Vision'}
                </p>
                <p className="mt-4 text-base leading-relaxed text-charcoal-500">
                  {ar ? vision.ar : vision.en}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          II — TRUST STRIP
          A quiet horizontal seam on paper-100.
         ───────────────────────────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container grid gap-10 py-14 md:grid-cols-4 md:gap-8">
          {[
            {
              k: ar ? 'مرجعية الترخيص' : 'Licensing authority',
              v: organization.license.authority_ar,
              s: organization.license.dateHijri,
            },
            {
              k: ar ? 'منظومة الجودة' : 'Quality system',
              v: 'ISO 9001:2015',
              s: ar ? 'منظومة دولية معتمدة' : 'Certified international standard',
            },
            {
              k: ar ? 'سنة التأسيس' : 'Established',
              v: organization.foundedHijri,
              s: `${organization.foundedGregorian} ${ar ? 'م' : 'CE'}`,
            },
            {
              k: ar ? 'المقر الرئيسي' : 'Headquarters',
              v: ar ? 'الرياض · حي البديعة' : 'Riyadh · Al-Badiah',
              s: ar
                ? 'شارع سليمان بن علي المشرف'
                : 'Sulaiman bin Ali Al-Mushref St.',
            },
          ].map((f) => (
            <div key={f.k}>
              <p className="eyebrow">{f.k}</p>
              <p className="mt-3 text-lg font-bold text-charcoal-500">{f.v}</p>
              <p className="mt-1 text-xs text-charcoal-300">{f.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          III — DOCTRINE
          The mission as a pull-quote with a slim eyebrow column.
         ───────────────────────────────────────────────────────────────── */}
      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{ar ? '٠٢ — العقيدة' : '02 — Doctrine'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {ar ? 'ما الذي يحرّكنا' : 'What moves us'}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal-300">
              {ar
                ? 'الرسالة المؤسسية ليست شعارًا — هي البوصلة التي تُقاس بها كل لجنة وكل برنامج وكل ريال يدخل أو يخرج.'
                : 'The mission is not a slogan — it is the compass against which every committee, every program, and every riyal in or out is measured.'}
            </p>
          </div>
          <div className="lg:col-span-8">
            <PullQuote
              attribution={ar ? 'الرسالة المؤسسية' : 'Institutional Mission'}
            >
              {ar ? mission.ar : mission.en}
            </PullQuote>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          III.5 — STAT CONSTELLATION
          Dark Misk-style panel with line-art icons + oversized figures.
          Mockup numbers — replaced by audited metrics before launch.
         ───────────────────────────────────────────────────────────────── */}
      <StatConstellation locale={locale} />

      {/* ─────────────────────────────────────────────────────────────────
          IV — FOUR FIELDS OF WORK
          A clean editorial list on a paper-100 band.
         ───────────────────────────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{ar ? '٠٣ — المحاور' : '03 — Fields'}</Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
                {ar
                  ? 'أربعةُ محاورَ تنتظمُ تحتها كلُّ برامج المؤسسة.'
                  : 'Four fields organize every program in the foundation.'}
              </h2>
            </div>
          </div>

          <ol>
            {[
              {
                n: 1,
                title_ar: 'تعليمٌ وتدريبٌ مهني',
                title_en: 'Education & vocational training',
                desc_ar:
                  'مسارات تدريبية مهنية وقانونية للشباب والفتيات تُعينهم على الاعتماد على النفس — وهو هدفنا المؤسسي الأول.',
                desc_en:
                  'Vocational, professional, and legal tracks that equip youth with the means of self-reliance — our first institutional objective.',
                href: '/committees/training',
              },
              {
                n: 2,
                title_ar: 'صحَّةٌ ورعايةٌ طبية',
                title_en: 'Health & medical care',
                desc_ar:
                  'علاج وتوعية ودعم طبي ونفسي يُنفَّذ بالشراكة مع مستشفيات ومراكز صحية معتمدة.',
                desc_en:
                  'Treatment, awareness, and medical/psychological support delivered with accredited hospital partners.',
                href: '/committees/health',
              },
              {
                n: 3,
                title_ar: 'إعاشةٌ وكفالةٌ ومساندة',
                title_en: 'Aid, sponsorship & relief',
                desc_ar:
                  'كفالة الأيتام، إطعام المحتاجين، سداد المديونيات، ودراسة الحالات المستحقة بمعايير محققة.',
                desc_en:
                  'Orphan sponsorship, food aid, debt relief, and verified-case social research.',
                href: '/committees/orphans',
              },
              {
                n: 4,
                title_ar: 'تمكينٌ اقتصاديٌّ مستدام',
                title_en: 'Sustainable economic empowerment',
                desc_ar:
                  'الأسر المنتجة، القرض الحسن، ومشاريع تنقل الأسرة من الكفاف إلى الكفاءة.',
                desc_en:
                  'Productive families, benevolent loans, and projects moving households from subsistence to sufficiency.',
                href: '/committees/productive-families',
              },
            ].map((it) => (
              <li
                key={it.n}
                className="grid grid-cols-12 items-start gap-x-6 gap-y-4 border-t border-paper-300 py-10 first:border-t-0"
              >
                <div className="col-span-12 md:col-span-2">
                  <p className="folio text-base">{toArabicIndic(it.n)}</p>
                </div>
                <h3 className="col-span-12 text-2xl font-bold leading-snug tracking-tight text-charcoal-500 md:col-span-5 md:text-3xl">
                  {ar ? it.title_ar : it.title_en}
                </h3>
                <div className="col-span-12 md:col-span-5">
                  <p className="text-base leading-relaxed text-charcoal-300">
                    {ar ? it.desc_ar : it.desc_en}
                  </p>
                  <Link
                    href={it.href as never}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-600"
                  >
                    {ar ? 'اقرأ التفاصيل ←' : 'Read details →'}
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          V — IMPACT METRICS
         ───────────────────────────────────────────────────────────────── */}
      <section className="container section-pad">
        <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{ar ? '٠٤ — الأرقام' : '04 — Figures'}</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
              {ar
                ? 'كلُّ رقمٍ يحمل مصدرَه ومنهجيةَ عَدِّه.'
                : 'Every figure carries its source and counting methodology.'}
            </h2>
            <p className="measure mt-6 text-base leading-relaxed text-charcoal-300">
              {ar
                ? 'لا نعرض أيَّ رقم دون أن يمرَّ عبر دليل توثيق مكتوب يحدّد المصدر والتاريخ والمسؤول. الفراغ أَولى من رقم بلا إسناد.'
                : 'No figure is shown without passing through a written documentation manual specifying source, date, and responsible party. Emptiness is preferable to a number without sourcing.'}
            </p>
          </div>
        </div>
        <MetricGrid locale={locale} />
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          V.5 — WEEKLY BRIEFING
          Pill-badge field report inspired by the Roumah printed sheet.
         ───────────────────────────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <WeeklyBriefing locale={locale} />
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          VI — COMMITTEES INDEX
         ───────────────────────────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{ar ? '٠٥ — اللجان' : '05 — Committees'}</Eyebrow>
            </div>
            <div className="lg:col-span-8 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
                {ar
                  ? 'إحدى عشرةَ لجنةً تعمل تحت سقفٍ واحد.'
                  : 'Eleven committees under one roof.'}
              </h2>
              <Link
                href="/committees"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-600"
              >
                {ar ? 'الفهرس الكامل ←' : 'Full index →'}
              </Link>
            </div>
          </div>

          <ol className="grid gap-x-12 md:grid-cols-2">
            {committees.slice(0, 6).map((c) => (
              <li key={c.slug} className="border-t border-paper-300">
                <Link
                  href={`/committees/${c.slug}` as never}
                  className="group grid grid-cols-12 items-baseline gap-x-5 py-7 transition-colors"
                >
                  <span className="folio col-span-2 text-base">
                    {toArabicIndic(c.order)}
                  </span>
                  <h3 className="col-span-9 text-xl font-bold leading-snug tracking-tight text-charcoal-500 transition-colors group-hover:text-ink-500 md:text-2xl">
                    {ar ? c.name.ar : c.name.en}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="col-span-1 text-end text-ink-500 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    →
                  </span>
                  <p className="col-span-12 col-start-3 mt-2 text-sm text-charcoal-300 md:col-span-9">
                    {ar ? c.beneficiaryGroup.ar : c.beneficiaryGroup.en}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          VII — STORY OF IMPACT
         ───────────────────────────────────────────────────────────────── */}
      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{ar ? '٠٦ — قصة أثر' : '06 — A story of impact'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {ar ? 'وجهٌ واحد، حكايةٌ واحدة' : 'One face, one story'}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-300">
              {ar
                ? 'لن نعرض قصة دون موافقة كتابية ممن تخصّه. وحتى تصل، نُبقي هذا المكان فارغًا عن قصد.'
                : "We will not publish a story without written consent from the person it concerns. Until then, this space is intentionally empty."}
            </p>
          </div>
          <div className="lg:col-span-8">
            <ImagePlate
              ratio="landscape"
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80"
              alt={ar ? 'أسرة تجتمع حول طاولة' : 'A family gathered around a table'}
              caption={
                ar
                  ? 'قصة أثر — صورة mockup مؤقتة قبل وصول الصور المرخّصة من فريق التواصل.'
                  : 'Impact story — mockup imagery pending licensed replacements from the comms team.'
              }
            />
            <div className="mt-8">
              <PendingNotice
                describe={
                  ar
                    ? 'قصة الأثر الحقيقية (مع اسم مستعار إن لزم وصورة مرخّصة) قيد الإعداد. لن تُستخدم صور Stock أو قصص مفبركة وفق سياسة المؤسسة.'
                    : 'The impact story (with pseudonym if needed and licensed photography) is being prepared. No stock imagery or fabricated stories will be used.'
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          VIII — SUSTAINABLE STORES
         ───────────────────────────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{ar ? '٠٧ — متاجرنا' : '07 — Our stores'}</Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
                {ar
                  ? 'ثلاثةُ متاجرَ تُحوّل العملَ إلى دخلٍ دائم.'
                  : 'Three stores converting work into lasting income.'}
              </h2>
              <p className="measure mt-6 text-base leading-relaxed text-charcoal-300">
                {ar
                  ? 'النموذج التجاري المستدام ليس ترفًا — هو كيف يبقى الوقف قائمًا حين يهدأ موسم التبرعات.'
                  : 'A sustainable commercial model is not a luxury — it is how a waqf endures when donation seasons quiet down.'}
              </p>
            </div>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {stores.map((s, idx) => {
              const storeMock: Record<
                string,
                { src: string; alt_ar: string; alt_en: string }
              > = {
                saed: {
                  src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
                  alt_ar: 'منتجات أسر منتجة',
                  alt_en: 'Productive families crafts',
                },
                'roumah-dukkan': {
                  src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
                  alt_ar: 'سوق محلي',
                  alt_en: 'Local market goods',
                },
                'arees-alward': {
                  src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
                  alt_ar: 'ترتيب زهور',
                  alt_en: 'Floral arrangement',
                },
              };
              const mock = storeMock[s.slug];
              return (
              <Link
                key={s.slug}
                href={`/stores/${s.slug}` as never}
                className="group block rounded-3xl border border-paper-300 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-500/40 hover:shadow-card"
              >
                <ImagePlate
                  ratio="square"
                  src={mock?.src}
                  alt={mock ? (ar ? mock.alt_ar : mock.alt_en) : undefined}
                />
                <p className="folio mt-6 text-sm">{toArabicIndic(idx + 1)}</p>
                <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-charcoal-500 transition-colors group-hover:text-ink-500">
                  {ar ? s.name.ar : s.name.en}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-300">
                  {ar ? s.role.ar : s.role.en}
                </p>
                <p className="mt-5 rounded-xl bg-ink-50 px-4 py-3 text-xs leading-relaxed text-ink-600">
                  {ar ? s.revenueDestination.ar : s.revenueDestination.en}
                </p>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          IX — PARTNERS
         ───────────────────────────────────────────────────────────────── */}
      <section className="container section-pad">
        <div className="mb-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{ar ? '٠٨ — الشركاء' : '08 — Partners'}</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
              {ar
                ? 'تسعةُ شركاءَ مُعلَنين رسميًا.'
                : 'Nine officially declared partners.'}
            </h2>
          </div>
        </div>
        <ul className="grid gap-x-12 md:grid-cols-3">
          {partners.map((p, idx) => (
            <li
              key={p.id}
              className="flex items-baseline gap-4 border-t border-paper-300 py-5"
            >
              <span className="folio text-xs">{toArabicIndic(idx + 1)}</span>
              <span className="text-lg font-bold text-charcoal-500">
                {ar ? p.name_ar : p.name_en}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          X — FINAL INVITATION
          A single dark surface — the locked brand green.
         ───────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink-deep text-white">
        <div className="container relative section-pad text-center">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/70">
            {ar ? 'دعوة' : 'An invitation'}
          </p>
          <h2 className="mx-auto mt-8 max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
            {ar ? hero.h1.ar : 'From Subsistence to Sufficiency.'}
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/80">
            {ar ? mission.ar : mission.en}
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white !text-ink-500 hover:bg-paper-100 hover:!text-ink-600"
            >
              <Link href="/donate">
                {ar ? 'تبرَّع الآن' : 'Donate now'}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/volunteer">
                {ar ? 'تطوَّع معنا' : 'Volunteer with us'}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
