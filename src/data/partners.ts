/** الشركاء التسعة المعلنون — CLAUDE.md §2 (لا نخترع شركاء). */

export type Partner = {
  id: string;
  name_ar: string;
  name_en: string;
};

export const partners: Partner[] = [
  {
    id: 'nca',
    name_ar: 'اللجنة الوطنية لمكافحة المخدرات',
    name_en: 'National Committee for Narcotics Control',
  },
  {
    id: 'binrushd',
    name_ar: 'بن رشد للعيون',
    name_en: 'Binrushd Ophthalmic',
  },
  {
    id: 'saudi-german',
    name_ar: 'مستشفيات السعودي الألماني',
    name_en: 'Saudi German Hospitals',
  },
  {
    id: 'ajlan',
    name_ar: 'العجلان للحلويات',
    name_en: 'Al-Ajlan Sweets',
  },
  {
    id: 'masaei',
    name_ar: 'مساعي الخيرية',
    name_en: 'Masaei Charity',
  },
  {
    id: 'ansa',
    name_ar: 'أنسا',
    name_en: 'Ansa',
  },
  {
    id: 'asiah',
    name_ar: 'آسية الوقفية',
    name_en: 'Asiah Waqf',
  },
  {
    id: 'harmony',
    name_ar: 'هارموني',
    name_en: 'Harmony',
  },
  {
    id: 'mother',
    name_ar: 'الأم المبدعة',
    name_en: 'The Creative Mother',
  },
];
