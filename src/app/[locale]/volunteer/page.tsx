import { setRequestLocale } from 'next-intl/server';
import { Input, Textarea, Label } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/editorial/primitives';
import { committees } from '@/data/committees';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Volunteer page.
 */

type Props = { params: Promise<{ locale: string }> };

const toArabicIndic = (n: number) =>
  n
    .toString()
    .padStart(2, '0')
    .replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default async function VolunteerPage({ params }: Props) {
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
            {isAr
              ? 'الفصل الحادي عشر · تطوَّع'
              : 'Chapter Eleven · Volunteer'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? 'كُن جزءًا من التغيير.' : 'Be part of the change.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'تأصيلُ العمل التطوعي هو الهدف المؤسسي السابع لأريس. انضمَّ إلى إحدى لجاننا المتخصِّصة وفق مهاراتك ووقتك المتاح.'
              : 'Institutionalizing volunteerism is the seventh institutional objective for Arees. Join one of our specialized committees based on your skills and available time.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Committee picker */}
          <div className="lg:col-span-5">
            <Eyebrow>{isAr ? '٠١ — اختر لجنة' : '01 — Pick a committee'}</Eyebrow>
            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-4xl">
              {isAr
                ? 'أينَ تودُّ أن تخدم؟'
                : 'Where would you like to serve?'}
            </h2>
            <ol className="mt-10">
              {committees.map((c) => (
                <li
                  key={c.slug}
                  className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-t border-paper-300 py-5 first:border-t-0"
                >
                  <span className="folio text-sm">
                    {toArabicIndic(c.order)}
                  </span>
                  <div>
                    <p className="text-base font-bold text-charcoal-500">
                      {isAr ? c.name.ar : c.name.en}
                    </p>
                    <p className="mt-1 text-xs text-charcoal-300">
                      {isAr ? c.beneficiaryGroup.ar : c.beneficiaryGroup.en}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Registration form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-paper-300 bg-paper-100 p-8 md:p-10">
              <Eyebrow>
                {isAr ? 'نموذج التسجيل' : 'Registration form'}
              </Eyebrow>
              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-4xl">
                {isAr ? 'سجِّل اهتمامك' : 'Register your interest'}
              </h2>
              <form className="mt-8 space-y-5">
                <div>
                  <Label htmlFor="v-name">
                    {isAr ? 'الاسم الكامل' : 'Full name'}
                  </Label>
                  <Input id="v-name" name="name" required />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="v-phone">
                      {isAr ? 'الهاتف' : 'Phone'}
                    </Label>
                    <Input id="v-phone" name="phone" type="tel" required />
                  </div>
                  <div>
                    <Label htmlFor="v-email">
                      {isAr ? 'البريد الإلكتروني' : 'Email'}
                    </Label>
                    <Input id="v-email" name="email" type="email" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="v-city">
                    {isAr ? 'المدينة' : 'City'}
                  </Label>
                  <Input id="v-city" name="city" required />
                </div>
                <div>
                  <Label htmlFor="v-skills">
                    {isAr ? 'المهارات والخبرات' : 'Skills & experience'}
                  </Label>
                  <Textarea id="v-skills" name="skills" rows={4} />
                </div>
                <p className="text-xs leading-relaxed text-charcoal-300">
                  {isAr
                    ? 'سيتم تفعيل حماية hCaptcha / Turnstile قبل الإطلاق الرسمي.'
                    : 'hCaptcha / Turnstile protection will be enabled before public launch.'}
                </p>
                <Button type="submit" size="lg" className="w-full">
                  {isAr ? 'تسجيل' : 'Register'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
