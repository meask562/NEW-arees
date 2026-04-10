import { setRequestLocale } from 'next-intl/server';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Input, Textarea, Label } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/editorial/primitives';
import { organization } from '@/data/organization';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) Contact page.
 */

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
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
            {isAr ? 'الفصل التاسع · اتصل بنا' : 'Chapter Nine · Contact'}
          </Eyebrow>
          <h1 className="hero-display mt-7">
            {isAr ? 'تواصَل مع المؤسسة.' : 'Get in touch.'}
          </h1>
          <p className="measure mt-10 text-xl leading-relaxed text-charcoal-400">
            {isAr
              ? 'لأي استفسار رسمي أو طلب مستفيد أو شراكة مؤسسية، استخدم إحدى القنوات الموثَّقة أدناه.'
              : 'For any official inquiry, beneficiary request, or institutional partnership, use one of the documented channels below.'}
          </p>
        </div>
      </header>

      <section className="container section-pad pt-0">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Info cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-paper-300 bg-white p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-500">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="eyebrow">{isAr ? 'المقر' : 'Headquarters'}</p>
                  <p className="mt-3 text-base leading-relaxed text-charcoal-500">
                    {isAr ? organization.address.ar : organization.address.en}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-paper-300 bg-white p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-500">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="eyebrow">{isAr ? 'الهواتف' : 'Phones'}</p>
                  <ul className="mt-3 space-y-1 text-base text-charcoal-500">
                    {organization.phones.map((p) => (
                      <li key={p}>
                        <a
                          href={`tel:${p}`}
                          dir="ltr"
                          className="transition-colors hover:text-ink-500"
                        >
                          {p}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-paper-300 bg-white p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-500">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="eyebrow">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </p>
                  <a
                    href={`mailto:${organization.email}`}
                    className="mt-3 block text-base text-charcoal-500 transition-colors hover:text-ink-500"
                    dir="ltr"
                  >
                    {organization.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-paper-300 bg-paper-100 p-8 md:p-10">
              <Eyebrow>
                {isAr ? 'نموذج التواصل' : 'Contact form'}
              </Eyebrow>
              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-4xl">
                {isAr ? 'أرسل رسالتك' : 'Send us a message'}
              </h2>
              <form className="mt-8 space-y-5">
                <div>
                  <Label htmlFor="c-name">
                    {isAr ? 'الاسم' : 'Name'}
                  </Label>
                  <Input id="c-name" name="name" required />
                </div>
                <div>
                  <Label htmlFor="c-email">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </Label>
                  <Input id="c-email" name="email" type="email" required />
                </div>
                <div>
                  <Label htmlFor="c-subject">
                    {isAr ? 'الموضوع' : 'Subject'}
                  </Label>
                  <Input id="c-subject" name="subject" required />
                </div>
                <div>
                  <Label htmlFor="c-message">
                    {isAr ? 'الرسالة' : 'Message'}
                  </Label>
                  <Textarea id="c-message" name="message" rows={5} required />
                </div>
                <p className="text-xs leading-relaxed text-charcoal-300">
                  {isAr
                    ? 'سيتم تفعيل حماية hCaptcha / Turnstile قبل الإطلاق الرسمي.'
                    : 'hCaptcha / Turnstile protection will be enabled before public launch.'}
                </p>
                <Button type="submit" size="lg" className="w-full">
                  {isAr ? 'إرسال' : 'Send'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
