/** القيم السبع — CLAUDE.md §1.4 (الترتيب ثابت). */

import type { BilingualText } from './types';

export type BrandValue = {
  id: string;
  title: BilingualText;
  description: BilingualText;
};

export const values: BrandValue[] = [
  {
    id: 'initiative',
    title: { ar: 'المبادرة', en: 'Initiative' },
    description: {
      ar: 'استباق الحاجة بحلول عملية قبل تفاقم المشكلة.',
      en: 'Anticipating need with practical solutions before problems deepen.',
    },
  },
  {
    id: 'transparency',
    title: { ar: 'الشفافية', en: 'Transparency' },
    description: {
      ar: 'إفصاح كامل عن الموارد والمصارف والأثر.',
      en: 'Full disclosure of resources, disbursements, and outcomes.',
    },
  },
  {
    id: 'institutional-work',
    title: { ar: 'العمل المؤسسي', en: 'Institutional Work' },
    description: {
      ar: 'قرارات مبنية على حوكمة وإجراءات موثّقة لا على أشخاص.',
      en: 'Decisions grounded in documented governance, not individuals.',
    },
  },
  {
    id: 'teamwork',
    title: { ar: 'روح الفريق', en: 'Teamwork' },
    description: {
      ar: 'تعاون داخلي يتجاوز حدود اللجان والإدارات.',
      en: 'Internal collaboration that transcends committee silos.',
    },
  },
  {
    id: 'sustainability',
    title: { ar: 'الاستدامة', en: 'Sustainability' },
    description: {
      ar: 'برامج تُنتج دخلًا دائمًا للمستفيد لا مساعدات متكررة.',
      en: 'Programs generating durable income for beneficiaries, not recurring aid.',
    },
  },
  {
    id: 'integration',
    title: { ar: 'التكامل', en: 'Integration' },
    description: {
      ar: 'شراكات مع الجهات المماثلة بدل تكرار الجهد.',
      en: 'Partnerships with peer entities instead of duplicating effort.',
    },
  },
  {
    id: 'quality',
    title: { ar: 'الجودة', en: 'Quality' },
    description: {
      ar: 'التزام بمعايير ISO 9001:2015 في كل عملية.',
      en: 'Committed to ISO 9001:2015 standards across every process.',
    },
  },
];
