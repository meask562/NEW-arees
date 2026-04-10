import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import { routing, type Locale } from '@/i18n/routing';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import '../globals.css';

/**
 * V4 — Institutional Modern (Misk-style) typography stack
 * ---------------------------------------------------------------------------
 *   Arabic (display + body): IBM Plex Sans Arabic
 *   Latin  (display + body): Inter
 *
 * A single confident modern sans per script, mirroring Misk Foundation.
 * All self-hosted via next/font/google → no runtime requests.
 *
 * Token variable names preserved (`--font-display-arabic`, `--font-display-latin`)
 * so all legacy CSS keeps resolving; both now point at their body counterpart.
 */
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body-arabic',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body-latin',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://arees.org.sa'),
  title: {
    default: 'مؤسسة أريس الوقفية — من الكفاف إلى الكفاءة',
    template: '%s · مؤسسة أريس الوقفية',
  },
  description:
    'وقف سعودي مرخّص من وزارة الثقافة، حاصل على شهادة ISO 9001:2015. من الكفاف إلى الكفاءة.',
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#006D3A',
  width: 'device-width',
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  // Keep both display and body CSS variables pointing at the same family
  // so legacy references to --font-display-arabic / --font-display-latin
  // inherit the V4 sans-only stack without breaking.
  const fontVars = `${plexArabic.variable} ${inter.variable}`;
  const fontAlias: React.CSSProperties = {
    // @ts-expect-error — custom properties
    '--font-display-arabic': 'var(--font-body-arabic)',
    '--font-display-latin': 'var(--font-body-latin)',
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={fontVars}
      style={fontAlias}
      suppressHydrationWarning
    >
      <body>
        <a href="#main" className="skip-link">
          {locale === 'ar' ? 'تخطّي إلى المحتوى' : 'Skip to content'}
        </a>
        <NextIntlClientProvider messages={messages}>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
