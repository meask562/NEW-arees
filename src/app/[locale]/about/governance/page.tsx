import { setRequestLocale } from 'next-intl/server';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PendingNotice } from '@/components/sections/pending-notice';
import { SectionHeading } from '@/components/sections/section-heading';
import { Eyebrow } from '@/components/editorial/primitives';
import { organization } from '@/data/organization';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Governance page.
 */

type Props = { params: Promise<{ locale: string }> };

export default async function GovernancePage({ params }: Props) {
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
          <Eyebrow>{isAr ? 'من نحن · الحوكمة' : 'About · Governance'}</Eyebrow>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-charcoal-500 md:text-6xl lg:text-7xl">
            {isAr ? 'الحوكمة والاعتماد' : 'Governance & Accreditation'}
          </h1>
          <p className="measure mt-8 text-lg leading-relaxed text-charcoal-400">
            {isAr
              ? 'مؤسسة أريس الوقفية كيان مرخّص رسميًا، ملتزم بمعايير جودة دولية موثّقة، ويخضع لحوكمة واضحة قابلة للمراجعة.'
              : 'Arees Waqf Foundation is an officially licensed entity committed to documented international quality standards and transparent, auditable governance.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="p-8 pt-8">
              <Eyebrow>
                {isAr ? 'الترخيص الرسمي' : 'Official license'}
              </Eyebrow>
              <p className="mt-5 text-2xl font-bold leading-snug text-charcoal-500">
                {organization.license.authority_ar}
              </p>
              <div className="mt-4 inline-flex items-center rounded-full bg-ink-50 px-4 py-1.5 text-sm font-semibold text-ink-600">
                {organization.license.dateHijri}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-8 pt-8">
              <Eyebrow>
                {isAr ? 'شهادة الجودة' : 'Quality certification'}
              </Eyebrow>
              <p className="mt-5 text-2xl font-bold leading-snug text-charcoal-500">
                {organization.quality}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-300">
                {isAr
                  ? 'منظومة إدارة الجودة الدولية المعتمدة.'
                  : 'Certified international quality management system.'}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow={isAr ? '٠٢ — المجلس' : '02 — Board'}
            title={isAr ? 'مجلس النظارة' : 'Board of Trustees'}
          />
          <PendingNotice describe="أسماء أعضاء مجلس النظارة وصفة كل عضو — قيد التحديث من الإدارة. لن نعرض أي اسم دون توثيق رسمي من المؤسسة." />
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow={isAr ? '٠٣ — اللوائح' : '03 — Bylaws'}
            title={isAr ? 'اللوائح الداخلية' : 'Internal Bylaws'}
          />
          <PendingNotice describe="اللائحة الداخلية ودليل الحوكمة — قيد التحديث من الإدارة. ستُنشر نصًا كاملًا وملفًا قابلًا للتحميل بعد الاعتماد." />
        </div>
      </section>
    </article>
  );
}
