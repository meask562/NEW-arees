/** المتاجر المستدامة الثلاثة — CLAUDE.md §5. */

import type { BilingualText, Slug } from './types';

export type Store = {
  slug: Slug;
  name: BilingualText;
  role: BilingualText;
  revenueDestination: BilingualText;
  linkedCommitteeSlug: string | null;
};

export const stores: Store[] = [
  {
    slug: 'saed',
    name: { ar: 'ساعد', en: 'Saed' },
    role: {
      ar: 'منصّة بيع لمنتجات الأسر المنتجة (خياطة، صناعات منزلية، حرف).',
      en: 'Sales channel for productive-family output (tailoring, home-crafts, handmade goods).',
    },
    revenueDestination: {
      ar: 'يعود الريع مباشرة إلى الأسر المنتجة المسجّلة في لجنة الأسر المنتجة.',
      en: 'Revenue flows directly to producing families registered with the Productive Families Committee.',
    },
    linkedCommitteeSlug: 'productive-families',
  },
  {
    slug: 'roumah-dukkan',
    name: { ar: 'دكان رومه', en: 'Roumah Dukkan' },
    role: {
      ar: 'الذراع التجاري لأوقاف رومه، يحمل علامتها ويُعرّف بها.',
      en: 'Commercial arm of Roumah Endowments, carrying and introducing its brand.',
    },
    revenueDestination: {
      ar: 'يُعاد استثمار الريع في برامج أوقاف رومه الصحية والتعليمية.',
      en: "Revenue is reinvested in Roumah's health and education programs.",
    },
    linkedCommitteeSlug: null,
  },
  {
    slug: 'arees-alward',
    name: { ar: 'أريس الورد', en: 'Arees Florist' },
    role: {
      ar: 'متجر زهور وترتيبات راقية — ذراع تجاري مستقل للمؤسسة.',
      en: 'A flowers and floral-arrangement boutique; an independent commercial arm.',
    },
    revenueDestination: {
      ar: 'يدعم الريع صندوق أريس العام لتمويل البرامج المستدامة.',
      en: "Revenue supports Arees's general fund for sustainable programs.",
    },
    linkedCommitteeSlug: null,
  },
];

export function getStoreBySlug(slug: string): Store | undefined {
  return stores.find((s) => s.slug === slug);
}
