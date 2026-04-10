/**
 * الأوقاف التسعة — صناديق وقفية مستقلة (مختلفة تمامًا عن اللجان).
 * CLAUDE.md §3 / §4: «أوقاف (9)» ≠ «لجان (11)».
 *
 * أسماء الصناديق التسعة **لم تصل بعد من الإدارة** (§13 من CLAUDE.md).
 * لا نخترع أسماء. نعرض 9 placeholders صريحة حتى يصل المحتوى الرسمي.
 *
 * رومه تُعرض كقسم تابع (§3.1): `endowments/roumah`.
 */

import type { BilingualText, Pending, Slug } from './types';
import { pending } from './types';

export type Endowment = {
  slug: Slug;
  name: BilingualText | Pending;
  summary: BilingualText | Pending;
  waqifConditions: BilingualText | Pending;
  disbursements: BilingualText | Pending;
};

function pendingEndowment(index: number): Endowment {
  return {
    slug: `fund-${index}`,
    name: pending(
      `اسم الصندوق الوقفي رقم ${index} — قيد التحديث من الإدارة`,
      `Endowment fund #${index} — pending from administration`
    ),
    summary: pending(
      `وصف صندوق الوقف رقم ${index} ومقصد الواقف — قيد التحديث من الإدارة`,
      `Fund ${index} description and endower intent — pending from administration`
    ),
    waqifConditions: pending(
      `شروط الواقف للصندوق رقم ${index} — قيد التحديث من الإدارة`,
      `Endower conditions for fund ${index} — pending from administration`
    ),
    disbursements: pending(
      `مصارف صندوق الوقف رقم ${index} — قيد التحديث من الإدارة`,
      `Disbursement channels for fund ${index} — pending from administration`
    ),
  };
}

export const endowments: Endowment[] = [
  pendingEndowment(1),
  pendingEndowment(2),
  pendingEndowment(3),
  pendingEndowment(4),
  pendingEndowment(5),
  pendingEndowment(6),
  pendingEndowment(7),
  pendingEndowment(8),
  pendingEndowment(9),
];

/** قسم أوقاف رومه — تابع لأريس (CLAUDE.md §0, §3.1). */
export const roumah = {
  slug: 'roumah',
  name: {
    ar: 'أوقاف رومه',
    en: 'Roumah Endowments',
  } as BilingualText,
  parentRelation: {
    ar: 'قسم تابع لمؤسسة أريس الوقفية.',
    en: 'A division under Arees Waqf Foundation.',
  } as BilingualText,
  summary: {
    ar: 'أوقاف رومه قسم داخلي ضمن أريس، يدير مجموعة من البرامج الصحية والتعليمية والتجارية تحت مظلّة واحدة. يرتبط بمتجر دكان رومه كذراع تجاري مستدام.',
    en: 'Roumah is an internal division under Arees managing a cluster of health, education, and commercial programs, with Roumah Dukkan as its sustainable commercial arm.',
  } as BilingualText,
  linkedPrograms: ['أجيال رومه', 'علاج رومه'],
  linkedStore: 'roumah-dukkan',
};
