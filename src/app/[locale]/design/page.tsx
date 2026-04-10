import { setRequestLocale } from 'next-intl/server';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Input, Textarea, Label } from '@/components/ui/input';
import { SectionHeading } from '@/components/sections/section-heading';
import { PendingNotice } from '@/components/sections/pending-notice';
import {
  DropCap,
  Eyebrow,
  FolioNumber,
  ImagePlate,
  Marginalia,
  PullQuote,
  Rule,
  StatNumber,
} from '@/components/editorial/primitives';
import { ink, paper, charcoal } from '@/design/tokens';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Design Showcase.
 * Internal reference for components, color, and typography.
 */

type Props = { params: Promise<{ locale: string }> };

export default async function DesignShowcase({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(rawLocale);
  const isAr = locale === 'ar';

  const inkShades = Object.entries(ink) as [string, string][];
  const paperShades = Object.entries(paper) as [string, string][];
  const charcoalShades = Object.entries(charcoal) as [string, string][];

  const groups = [
    { label: 'Ink — locked brand green', shades: inkShades },
    { label: 'Paper — white + warm neutrals', shades: paperShades },
    { label: 'Charcoal — text', shades: charcoalShades },
  ];

  return (
    <article>
      {/* ─── Masthead ────────────────────────────────────────────────── */}
      <header className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-green opacity-60"
        />
        <div className="container relative section-pad">
          <Eyebrow>{isAr ? 'مرجع داخلي' : 'Internal Reference'}</Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr
              ? 'نظامُ التصميم — الإصدار الرابع.'
              : 'Design System \u2014 Fourth Edition.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'الإصدار الرابع · مؤسسي حديث. مرجعٌ داخلي للمكوّنات والألوان والطباعة. غير مرتبط من القائمة العامة.'
              : 'Fourth edition · Institutional Modern. Internal reference for components, colors, and typography. Not linked from public navigation.'}
          </p>
        </div>
      </header>

      <div className="container space-y-32 section-pad">
        {/* ─── I · Color ───────────────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠١ — الألوان' : '01 — Color'}</Eyebrow>
            <FolioNumber n={1} />
          </div>

          <div className="space-y-12">
            {groups.map((group) => (
              <div key={group.label}>
                <p className="text-xl font-bold text-charcoal-500">
                  {group.label}
                </p>
                <div className="mt-5 grid grid-cols-5 gap-3 md:grid-cols-10">
                  {group.shades.map(([k, v]) => (
                    <div key={k}>
                      <div
                        className="h-20 w-full rounded-xl border border-paper-300"
                        style={{ backgroundColor: v }}
                      />
                      <p className="mt-2 font-mono text-[10px] text-charcoal-400">
                        {k}
                      </p>
                      <p className="font-mono text-[10px] text-charcoal-300">
                        {v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── II · Typography ─────────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠٢ — الطباعة' : '02 — Typography'}</Eyebrow>
            <FolioNumber n={2} />
          </div>
          <div className="space-y-10">
            <h1 className="hero-display">مِنَ الكَفافِ ← الكَفاءَة</h1>
            <h1 className="hero-display">From Subsistence to Sufficiency</h1>
            <Rule className="w-16" />
            <h2 className="text-5xl font-bold leading-tight tracking-tight text-charcoal-500">
              عنوان رئيسي · H2
            </h2>
            <h3 className="text-3xl font-bold leading-snug tracking-tight text-charcoal-500">
              عنوان فرعي · H3
            </h3>
            <DropCap>
              هذه فقرةٌ افتتاحية كبيرة الحجم، تُستخدم لافتتاح الأقسام التحريرية
              في نمط التقارير السنوية.
            </DropCap>
            <PullQuote attribution={isAr ? 'مثال' : 'Example'}>
              «الشفافيةُ ليست خيارًا اختياريًا لوقفٍ مرخّص؛ هي مطلبُ حوكمةٍ
              أساسي.»
            </PullQuote>
          </div>
        </section>

        {/* ─── III · Buttons ───────────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠٣ — الأزرار' : '03 — Buttons'}</Eyebrow>
            <FolioNumber n={3} />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        {/* ─── IV · Badges ─────────────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠٤ — الشارات' : '04 — Badges'}</Eyebrow>
            <FolioNumber n={4} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="gold">Gold</Badge>
            <Badge variant="pending">Pending</Badge>
          </div>
        </section>

        {/* ─── V · Cards ───────────────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠٥ — البطاقات' : '05 — Cards'}</Eyebrow>
            <FolioNumber n={5} />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>عنوان البطاقة · Card title</CardTitle>
                <CardDescription>
                  وصفٌ موجز للبطاقة بنمطٍ تحريري هادئ.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-base text-charcoal-300">محتوى البطاقة.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <Eyebrow>Variant</Eyebrow>
                <p className="mt-4 text-2xl font-bold leading-snug text-charcoal-500">
                  بطاقةٌ بسيطة بدون رأس.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* ─── VI · Forms ──────────────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠٦ — النماذج' : '06 — Forms'}</Eyebrow>
            <FolioNumber n={6} />
          </div>
          <div className="max-w-md space-y-6">
            <div>
              <Label htmlFor="d-name">الاسم · Name</Label>
              <Input id="d-name" placeholder="مثال — للعرض فقط" />
            </div>
            <div>
              <Label htmlFor="d-text">الرسالة · Message</Label>
              <Textarea id="d-text" placeholder="نص متعدد الأسطر" rows={4} />
            </div>
          </div>
        </section>

        {/* ─── VII · Editorial primitives ──────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>
              {isAr ? '٠٧ — العناصر التحريرية' : '07 — Editorial Primitives'}
            </Eyebrow>
            <FolioNumber n={7} />
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <Eyebrow>Rules</Eyebrow>
              <Rule className="mt-4" />
              <Rule variant="gold" className="my-4" />
              <Rule variant="thick" className="my-4" />
              <Rule variant="double" className="my-4" />
            </div>
            <div>
              <Eyebrow>Folio numbers</Eyebrow>
              <div className="mt-4 flex gap-8">
                <FolioNumber n={1} />
                <FolioNumber n={5} />
                <FolioNumber n={11} />
              </div>
            </div>
            <Marginalia>
              هذه ملاحظةٌ هامشية (marginalia) — تُستخدم لوضع تعليقاتٍ جانبية
              بجوار النص الأصلي.
            </Marginalia>
            <SectionHeading
              eyebrow="Section heading"
              title="عنوانُ قسمٍ تحريري"
              description="وصفٌ قصير يوضّح غرض القسم."
            />
          </div>
        </section>

        {/* ─── VIII · Stat number + image plate ────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>{isAr ? '٠٨ — أرقام وصور' : '08 — Stats & plates'}</Eyebrow>
            <FolioNumber n={8} />
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            <StatNumber
              value="1,077,871"
              label="إجمالي المستفيدين تراكميًا"
              source="مثال للعرض · غير مُسنَد"
            />
            <ImagePlate
              ratio="landscape"
              caption={isAr ? 'صورة مرخّصة قيد الإعداد.' : 'Licensed plate, in preparation.'}
            />
          </div>
        </section>

        {/* ─── IX · Pending notice ─────────────────────────────────── */}
        <section>
          <div className="mb-12 flex items-baseline justify-between border-b border-paper-300 pb-5">
            <Eyebrow>
              {isAr ? '٠٩ — إشعار قيد التحديث' : '09 — Pending Notice'}
            </Eyebrow>
            <FolioNumber n={9} />
          </div>
          <PendingNotice describe="مثال على إشعار محتوى قيد التحديث من الإدارة." />
        </section>
      </div>
    </article>
  );
}
