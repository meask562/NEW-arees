/**
 * Metrics loader — القاعدة البنيوية من §6.1 في CLAUDE.md.
 *
 * كل مقياس يُعرض في الواجهة يجب أن يمر عبر metrics.json ويستوفي
 * الحقول التسعة الإلزامية. إن كانت value = null، البطاقة لا تُرندر.
 */
import metricsFile from '../../metrics.json';

export type Metric = {
  id: string;
  label_ar: string;
  label_en: string;
  value: number | null;
  unit: string;
  source: string;
  methodology: string;
  last_verified_date: string;
  verified_by: string;
  notes?: string;
};

type MetricsDocument = {
  metrics: Metric[];
  [key: string]: unknown;
};

const REQUIRED_FIELDS: (keyof Metric)[] = [
  'id',
  'label_ar',
  'label_en',
  'unit',
  'source',
  'methodology',
  'last_verified_date',
  'verified_by',
];

function isRenderable(metric: Metric): boolean {
  if (metric.value === null || metric.value === undefined) return false;
  for (const field of REQUIRED_FIELDS) {
    const val = metric[field];
    if (typeof val !== 'string' || val.trim().length === 0) return false;
  }
  return true;
}

/** يُعيد فقط المقاييس المستوفية لجميع قواعد §6.1. */
export function getRenderableMetrics(): Metric[] {
  const doc = metricsFile as unknown as MetricsDocument;
  if (!Array.isArray(doc.metrics)) return [];
  return doc.metrics.filter(isRenderable);
}

/** يُعيد مقياسًا واحدًا بالـ id إن كان مستوفيًا للشروط. */
export function getMetric(id: string): Metric | null {
  return getRenderableMetrics().find((m) => m.id === id) ?? null;
}
