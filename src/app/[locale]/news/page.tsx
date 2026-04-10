import { setRequestLocale } from 'next-intl/server';
import { Eyebrow, ImagePlate } from '@/components/editorial/primitives';
import { PendingNotice } from '@/components/sections/pending-notice';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) News Index (scaffolding state).
 */

type Props = { params: Promise<{ locale: string }> };

export default async function NewsPage({ params }: Props) {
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
            {isAr ? 'الفصل السابع · الأخبار' : 'Chapter Seven · News'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? 'أخبارُ المؤسسة.' : 'Foundation news.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'قسم الأخبار سيُبنى على نظام محتوى خفيف يديره فريق المؤسسة مع مراجعة تحريرية قبل النشر. لا قصة دون تحقّق.'
              : 'The news section will run on a lightweight CMS managed by the foundation team with editorial review before publication. No story without verification.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <ImagePlate
          ratio="wide"
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1600&q=80"
          alt={isAr ? 'جريدة على طاولة' : 'A newspaper on a table'}
          caption={
            isAr
              ? 'صورة mockup مؤقتة لقسم الأخبار.'
              : 'Mockup imagery pending the news team deliverables.'
          }
        />
      </section>

      <section className="container section-pad pt-0">
        <PendingNotice
          describe={
            isAr
              ? 'الأخبار قيد الإعداد من الفريق التحريري. لن تُنشر أي قصة دون مراجعة رسمية، ولن تُستخدم صور عامة أو قصص غير مُثبتة.'
              : 'News stories are pending editorial preparation. No story will be published without official review, and no stock imagery or unverified claims will be used.'
          }
        />
      </section>
    </article>
  );
}
