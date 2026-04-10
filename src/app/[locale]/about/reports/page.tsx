import { setRequestLocale } from 'next-intl/server';
import { PendingNotice } from '@/components/sections/pending-notice';
import { Eyebrow } from '@/components/editorial/primitives';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Annual Reports page.
 */

type Props = { params: Promise<{ locale: string }> };

export default async function ReportsPage({ params }: Props) {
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
          <Eyebrow>{isAr ? 'من نحن · التقارير' : 'About · Reports'}</Eyebrow>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-charcoal-500 md:text-6xl lg:text-7xl">
            {isAr
              ? 'التقارير السنوية والمالية'
              : 'Annual & Financial Reports'}
          </h1>
          <p className="measure mt-8 text-lg leading-relaxed text-charcoal-400">
            {isAr
              ? 'الشفافية المالية التزام حوكمي أساسي لوقف مرخّص. نعمل على إتاحة التقارير السنوية والبيانات المالية المدقّقة للعموم.'
              : 'Financial transparency is a core governance commitment for a licensed waqf. We are preparing annual and audited financial statements for public release.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <PendingNotice describe="التقارير السنوية والبيانات المالية المدقّقة قيد الإعداد للنشر. تاريخ الإصدار المتوقع — قيد التحديث من الإدارة. ستُعرض هنا ملفات PDF قابلة للتحميل فور اعتمادها." />
      </section>
    </article>
  );
}
