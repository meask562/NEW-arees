/** حقائق تنظيمية موثّقة — CLAUDE.md §2. لا تُعدَّل إلا عند تغيّر رسمي. */

export const organization = {
  legalName: {
    ar: 'مؤسسة أريس الوقفية',
    en: 'Arees Waqf Foundation',
  },
  license: {
    authority_ar: 'وزارة الثقافة (سابقًا الشؤون الاجتماعية)',
    authority_en: 'Ministry of Culture (formerly Social Affairs)',
    dateHijri: '27/2/1437هـ',
  },
  quality: 'ISO 9001:2015',
  foundedHijri: '1437هـ',
  foundedGregorian: '2015',
  address: {
    ar: 'الرياض · حي البديعة · شارع سليمان بن علي المشرف',
    en: 'Riyadh · Al-Badiah · Sulaiman bin Ali Al-Mushref Street',
  },
  phones: ['0508899439', '0114340208'],
  email: 'Info@Arees.Org.Sa',
  social: {
    twitter: 'https://twitter.com/arees_org',
    instagram: 'https://www.instagram.com/arees_org',
    snapchat: 'https://www.snapchat.com/add/arees_org',
    // YouTube / TikTok: غير موجودة حاليًا. لا تخترع (CLAUDE.md §2).
  },
} as const;
