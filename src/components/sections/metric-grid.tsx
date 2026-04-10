import { getRenderableMetrics, type Metric } from '@/lib/metrics';
import { formatNumber } from '@/lib/utils';
import { PendingNotice } from './pending-notice';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) metric grid.
 * Oversized green stat numbers above a bold label and a hairline-ruled
 * attribution line. Grid sits on a pure white canvas.
 */

type MetricGridProps = {
  locale: Locale;
  ids?: string[];
};

function MetricFigure({ metric, locale }: { metric: Metric; locale: Locale }) {
  return (
    <figure className="border-t border-paper-300 pt-8">
      <div className="stat-num">
        {metric.value !== null ? formatNumber(metric.value, locale) : '—'}
      </div>
      <figcaption className="mt-6">
        <p className="text-xl font-bold leading-snug text-charcoal-500">
          {locale === 'ar' ? metric.label_ar : metric.label_en}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-300">
          {metric.methodology}
        </p>
        <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
          {metric.source} · {metric.last_verified_date}
        </p>
      </figcaption>
    </figure>
  );
}

export function MetricGrid({ locale, ids }: MetricGridProps) {
  const all = getRenderableMetrics();
  const metrics = ids ? all.filter((m) => ids.includes(m.id)) : all;

  if (metrics.length === 0) {
    return (
      <PendingNotice describe="المقاييس الرقمية قيد التوثيق — لن تُعرض أي بطاقات أرقام حتى تصل منهجية العدّ ومصادر التحقق من الإدارة (راجع §6 من دليل الحوكمة الداخلية)." />
    );
  }

  return (
    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
      {metrics.map((m) => (
        <MetricFigure key={m.id} metric={m} locale={locale} />
      ))}
    </div>
  );
}
