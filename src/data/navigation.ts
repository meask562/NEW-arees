/** بنية القائمة الرئيسية — CLAUDE.md §3.1. */

export type NavItem = {
  href: string;
  label_ar: string;
  label_en: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  { href: '/', label_ar: 'الرئيسية', label_en: 'Home' },
  { href: '/about', label_ar: 'من نحن', label_en: 'About' },
  { href: '/committees', label_ar: 'اللجان', label_en: 'Committees' },
  {
    href: '/programs',
    label_ar: 'البرامج',
    label_en: 'Programs',
    children: [
      { href: '/programs', label_ar: 'البرامج', label_en: 'Programs' },
      { href: '/initiatives', label_ar: 'المبادرات', label_en: 'Initiatives' },
      { href: '/projects', label_ar: 'المشاريع', label_en: 'Projects' },
    ],
  },
  {
    href: '/endowments',
    label_ar: 'الأوقاف',
    label_en: 'Endowments',
    children: [
      { href: '/endowments', label_ar: 'الأوقاف التسعة', label_en: 'The Nine Funds' },
      { href: '/endowments/roumah', label_ar: 'أوقاف رومه', label_en: 'Roumah' },
    ],
  },
  { href: '/stores', label_ar: 'المتاجر', label_en: 'Stores' },
  { href: '/news', label_ar: 'الأخبار', label_en: 'News' },
  { href: '/partners', label_ar: 'الشركاء', label_en: 'Partners' },
  { href: '/contact', label_ar: 'اتصل بنا', label_en: 'Contact' },
];
