import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow, ImagePlate } from '@/components/editorial/primitives';
import { PendingNotice } from '@/components/sections/pending-notice';
import { committees } from '@/data/committees';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Donate page.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function DonatePage({ params }: Props) {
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
            {isAr ? 'الفصل العاشر · تبرَّع' : 'Chapter Ten · Donate'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr
              ? 'تبرَّع بشفافيةٍ كاملة.'
              : 'Give with full transparency.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'مؤسسة أريس وقفٌ سعودي مرخَّص منذ ١٤٣٧هـ وحاصلٌ على ISO 9001:2015. كلُّ تبرُّعٍ يمرُّ عبر قناةٍ موثَّقة ويُربط بلجنةٍ محدَّدة.'
              : 'Arees is a licensed Saudi waqf since 1437H and holds ISO 9001:2015. Every donation flows through a documented channel linked to a specific committee.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <ImagePlate
          ratio="wide"
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=80"
          alt={isAr ? 'يد تقدّم مساعدة' : 'A hand offering support'}
          caption={
            isAr
              ? 'صورة mockup مؤقتة لصفحة التبرّع.'
              : 'Mockup imagery pending licensed replacement.'
          }
        />
      </section>

      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠١ — وجهةُ التبرُّع' : '01 — Direction'}</Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl lg:text-6xl">
                {isAr
                  ? 'اختر وجهةَ تبرُّعك من بين اللجان الإحدى عشرة.'
                  : 'Choose where your gift goes across the eleven committees.'}
              </h2>
              <p className="measure mt-6 text-base leading-relaxed text-charcoal-300">
                {isAr
                  ? 'كلُّ لجنةٍ تخدم فئةً مستفيدةً محدَّدة. يمكنك توجيهُ تبرُّعك بدقةٍ بدل أن يُترك دون إسناد.'
                  : 'Each committee serves a defined beneficiary group. You can direct your donation precisely instead of leaving it unattributed.'}
              </p>
            </div>
          </div>

          <ol className="grid gap-x-12 md:grid-cols-2">
            {committees.map((c) => (
              <li key={c.slug} className="border-t border-paper-300">
                <Link
                  href={`/committees/${c.slug}` as never}
                  className="group grid grid-cols-12 items-baseline gap-x-5 py-7 transition-colors"
                >
                  <span className="folio col-span-2 text-base">
                    {toArabicIndic(c.order)}
                  </span>
                  <h3 className="col-span-9 text-lg font-bold leading-snug tracking-tight text-charcoal-500 transition-colors group-hover:text-ink-500 md:text-xl">
                    {isAr ? c.name.ar : c.name.en}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="col-span-1 text-end text-ink-500 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    →
                  </span>
                  <p className="col-span-12 col-start-3 mt-2 text-sm text-charcoal-300 md:col-span-9">
                    {isAr ? c.beneficiaryGroup.ar : c.beneficiaryGroup.en}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{isAr ? '٠٢ — قناةُ الدفع' : '02 — Payment channel'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {isAr ? 'قيد الإعداد' : 'Under preparation'}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <PendingNotice
              describe={
                isAr
                  ? 'ربطُ بوابة الدفع الإلكترونية الرسمية قيد الإعداد مع مزوِّد دفعٍ معتمد. حتى ذلك الحين، التبرُّعات تُستقبَل عبر القنوات البنكية المباشرة للمؤسسة — يُرجى التواصل عبر صفحة "اتصل بنا".'
                  : "Official online payment gateway integration is being arranged with a certified provider. Meanwhile, donations are accepted via the foundation's direct banking channels — please use the Contact page."
              }
            />
          </div>
        </div>
      </section>
    </article>
  );
}
