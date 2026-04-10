import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow, ImagePlate } from '@/components/editorial/primitives';
import { PendingNotice } from '@/components/sections/pending-notice';
import { stores, getStoreBySlug } from '@/data/stores';
import { getCommitteeBySlug } from '@/data/committees';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Store Detail.
 */

const storeMockImages: Record<
  string,
  { src: string; alt_ar: string; alt_en: string }
> = {
  saed: {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80',
    alt_ar: 'منتجات أسر منتجة',
    alt_en: 'Productive families crafts',
  },
  'roumah-dukkan': {
    src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80',
    alt_ar: 'سوق محلي',
    alt_en: 'Local market goods',
  },
  'arees-alward': {
    src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1600&q=80',
    alt_ar: 'ترتيب زهور',
    alt_en: 'Floral arrangement',
  },
};

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return stores.flatMap((s) =>
    ['ar', 'en'].map((locale) => ({ locale, slug: s.slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const s = getStoreBySlug(slug);
  if (!s) return {};
  return { title: locale === 'ar' ? s.name.ar : s.name.en };
}

export default async function StoreDetailPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  const store = getStoreBySlug(slug);
  if (!store) notFound();

  const committee = store.linkedCommitteeSlug
    ? getCommitteeBySlug(store.linkedCommitteeSlug)
    : null;

  const mock = storeMockImages[store.slug];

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
            <Link href="/stores" className="transition-colors hover:text-ink-500">
              {isAr ? 'المتاجر' : 'Stores'}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-charcoal-500">
              {isAr ? store.name.ar : store.name.en}
            </span>
          </div>

          <Eyebrow className="mt-8">
            {isAr ? 'متجرٌ مستدام' : 'A sustainable store'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? store.name.ar : store.name.en}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr ? store.role.ar : store.role.en}
          </p>
        </div>
      </header>

      {/* ─── Hero plate ───────────────────────────────────────────── */}
      <section className="container section-pad pt-0">
        <ImagePlate
          ratio="wide"
          src={mock?.src}
          alt={mock ? (isAr ? mock.alt_ar : mock.alt_en) : undefined}
          caption={
            isAr
              ? 'صورة mockup مؤقتة قبل وصول الصور المرخّصة من فريق المتجر.'
              : 'Mockup imagery pending licensed replacement from the store team.'
          }
        />
      </section>

      {/* ─── Revenue flow ─────────────────────────────────────────── */}
      <section className="border-y border-paper-300 bg-paper-100">
        <div className="container section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>{isAr ? '٠١ — الشفافية' : '01 — Transparency'}</Eyebrow>
              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
                {isAr ? 'إلى أين يذهب الريع' : 'Where revenue goes'}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-paper-300 bg-white p-8">
                <p className="text-lg leading-relaxed text-charcoal-500">
                  {isAr
                    ? store.revenueDestination.ar
                    : store.revenueDestination.en}
                </p>
                {committee ? (
                  <Link
                    href={`/committees/${committee.slug}` as never}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-ink-500/30 bg-ink-50 px-5 text-sm font-semibold text-ink-600 transition-colors hover:border-ink-500 hover:bg-ink-100"
                  >
                    {isAr
                      ? `اللجنة المرتبطة: ${committee.name.ar} ←`
                      : `Linked committee: ${committee.name.en} →`}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Products placeholder ─────────────────────────────────── */}
      <section className="container section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{isAr ? '٠٢ — المنتجات' : '02 — Products'}</Eyebrow>
            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
              {isAr ? 'الكتالوج قيد الإعداد' : 'Catalog in preparation'}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <PendingNotice
              describe={
                isAr
                  ? 'كتالوج المنتجات والصور الحقيقية قيد الإعداد من فريق المتجر. لن تُعرض صور عامة (stock) وفقًا لسياسة الموقع.'
                  : 'Product catalog and authentic photography are being prepared by the store team. No stock imagery will be used, per site policy.'
              }
            />
          </div>
        </div>
      </section>

      {/* ─── Return strip ─────────────────────────────────────────── */}
      <section className="border-t border-paper-300 bg-white">
        <div className="container py-10">
          <Link
            href="/stores"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-paper-300 bg-white px-6 text-sm font-semibold text-charcoal-500 transition-colors hover:border-ink-500 hover:text-ink-500"
          >
            {isAr ? '← العودة إلى المتاجر' : '← Back to stores'}
          </Link>
        </div>
      </section>
    </article>
  );
}
