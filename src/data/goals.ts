/**
 * الأهداف الثمانية — CLAUDE.md §1.5.
 * الترقيم الصحيح 1-8 بالتسلسل (الموقع القديم عرضها مبعثرة: خطأ إملائي مُصحَّح).
 */

import type { BilingualText } from './types';

export type Goal = {
  index: number;
  text: BilingualText;
};

export const goals: Goal[] = [
  {
    index: 1,
    text: {
      ar: 'تدريب الشباب على الاعتماد على النفس.',
      en: 'Training youth for self-reliance.',
    },
  },
  {
    index: 2,
    text: {
      ar: 'تنمية الموارد الوقفية وحفظها وفق شروط الواقفين ومقاصد الشريعة.',
      en: "Developing and preserving waqf resources per endowers' conditions and Shariah objectives.",
    },
  },
  {
    index: 3,
    text: {
      ar: 'دراسة الحالات المستحقة للمساعدة.',
      en: 'Studying cases eligible for assistance.',
    },
  },
  {
    index: 4,
    text: {
      ar: 'تطوير وتنمية ذوي الاحتياجات الخاصة.',
      en: 'Developing and supporting people with special needs.',
    },
  },
  {
    index: 5,
    text: {
      ar: 'التعاون مع الجهات الوقفية المماثلة.',
      en: 'Cooperating with peer waqf entities.',
    },
  },
  {
    index: 6,
    text: {
      ar: 'دعم الأبحاث العلمية.',
      en: 'Supporting scientific research.',
    },
  },
  {
    index: 7,
    text: {
      ar: 'تأصيل العمل التطوعي.',
      en: 'Embedding a culture of structured volunteering.',
    },
  },
  {
    index: 8,
    text: {
      ar: 'توحيد خطة التنسيق المؤسسي.',
      en: 'Unifying institutional coordination planning.',
    },
  },
];
