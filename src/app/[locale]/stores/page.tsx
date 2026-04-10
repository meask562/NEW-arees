import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Eyebrow, ImagePlate } from '@/components/editorial/primitives';
import { stores } from '@/data/stores';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Stores Index.
 */

const storeMockImages: Record<
  string,
  { src: string; alt_ar: string; alt_en: string }
> = {
  saed: {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80',
    alt_ar: 'منتجات أسر منتجة',
    alt_en: 'Productive families crafts',
  },
  'roumah-dukkan': {
    src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    alt_ar: 'سوق محلي',
    alt_en: 'Local market goods',
  },
  'arees-alward': {
    src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80',
    alt_ar: 'ترتيب زهور',
    alt_en: 'Floral arrangement',
  },
};

type Props = { params: Promise<{ locale: string }> };

export default async function StoresIndexPage({ params }: Props) {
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
          <Eyebrow>{isAr ? 'الفصل الخامس · المتاجر' : 'Chapter Five · Stores'}</Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr
              ? 'نموذجُ الدَخلِ المستدام.'
              : 'A sustainable revenue model.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'ثلاثةُ متاجرَ حقيقية تمثّل قناة دخلٍ مستدامة للوقف، وتربط برامج التمكين الاقتصادي بالسوق مباشرة.'
              : 'Three real stores forming a sustainable revenue channel for the waqf, directly linking economic-empowerment programs to market.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <div className="grid gap-10 md:grid-cols-3">
          {stores.map((s) => {
            const mock = storeMockImages[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/stores/${s.slug}` as never}
                className="group block rounded-3xl border border-paper-300 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-500/40 hover:shadow-card"
              >
                <ImagePlate
                  ratio="landscape"
                  src={mock?.src}
                  alt={mock ? (isAr ? mock.alt_ar : mock.alt_en) : undefined}
                />
                <h2 className="mt-6 text-2xl font-bold leading-snug tracking-tight text-charcoal-500 transition-colors group-hover:text-ink-500">
                  {isAr ? s.name.ar : s.name.en}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-300">
                  {isAr ? s.role.ar : s.role.en}
                </p>
                <p className="mt-5 rounded-xl bg-ink-50 px-4 py-3 text-xs leading-relaxed text-ink-600">
                  <span className="font-bold">
                    {isAr ? 'مصير الريع: ' : 'Revenue flow: '}
                  </span>
                  {isAr ? s.revenueDestination.ar : s.revenueDestination.en}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </article>
  );
}
