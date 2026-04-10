/**
 * كتالوج اللجان الإحدى عشرة — CLAUDE.md §4.
 * كل لجنة تحتاج: جملة تعريفية، الفئة المستفيدة، قائمة البرامج/المبادرات/المشاريع،
 * ومقياس أثر واحد مُسنَد. المقياس يُقرأ من metrics.json — إن لم يكن هناك
 * قيمة، لا يُرندر (CLAUDE.md §6).
 */

import type { BilingualText, Pending, Slug } from './types';
import { pending } from './types';

export type Committee = {
  slug: Slug;
  order: number;
  name: BilingualText;
  beneficiaryGroup: BilingualText;
  summary: BilingualText | Pending;
  programs: string[];
  initiatives: string[];
  projects: string[];
  /** id للبحث في metrics.json. null = لا مقياس مُسنَد بعد. */
  impactMetricId: string | null;
};

export const committees: Committee[] = [
  {
    slug: 'training',
    order: 1,
    name: { ar: 'لجنة التدريب', en: 'Training Committee' },
    beneficiaryGroup: {
      ar: 'الشباب والفتيات الباحثون عن استقلال اقتصادي.',
      en: 'Youth seeking economic independence.',
    },
    summary: {
      ar: 'تبني قدرات الشباب ليستطيعوا الاعتماد على أنفسهم اقتصاديًا واجتماعيًا، عبر مسارات تدريب مهنية وقانونية.',
      en: 'Builds youth capacity for economic and social self-reliance through professional and legal training tracks.',
    },
    programs: ['عزام', 'هذه ابنتي', 'سترة', 'أجيال رومه', 'عمار الأرض', 'كفاءتي', 'خطوات'],
    initiatives: ['خطوات', 'الخيمة القانونية'],
    projects: [],
    impactMetricId: 'training_participants_cumulative',
  },
  {
    slug: 'rehabilitation',
    order: 2,
    name: { ar: 'لجنة التأهيل', en: 'Rehabilitation Committee' },
    beneficiaryGroup: {
      ar: 'الأسر المستهدفة بالتأهيل الاجتماعي والتربوي.',
      en: 'Families targeted by social and educational rehabilitation.',
    },
    summary: {
      ar: 'تعيد تأهيل الأسر المتعثّرة عبر برامج متخصصة تُعيد بناء الثقة والمهارات.',
      en: 'Rehabilitates struggling families through programs that rebuild confidence and skills.',
    },
    programs: ['صيب الديم', 'لين', 'بصائر'],
    initiatives: [],
    projects: [],
    impactMetricId: 'rehabilitation_families',
  },
  {
    slug: 'benevolent-loan',
    order: 3,
    name: { ar: 'لجنة القرض الحسن', en: 'Benevolent Loan Committee' },
    beneficiaryGroup: {
      ar: 'الأسر والأفراد المحتاجون لتمويل لا ربوي لأغراض أساسية.',
      en: 'Families and individuals needing interest-free financing for essentials.',
    },
    summary: {
      ar: 'تمنح قروضًا حسنة غير ربوية لأغراض الزواج والعلاج والسكن والبدء في أعمال صغيرة.',
      en: 'Provides interest-free benevolent loans for marriage, medical care, housing, and microenterprise.',
    },
    programs: ['عطاء', 'القرض الحسن'],
    initiatives: [],
    projects: [
      'ميسرة',
      'بدايات',
      'كمل',
      'لا تعقدها وامتلكها',
      'دار',
      'إعانة زواج',
      'مساعدة علاج',
    ],
    impactMetricId: 'loans_disbursed_cumulative',
  },
  {
    slug: 'social-research',
    order: 4,
    name: { ar: 'لجنة البحث الاجتماعي', en: 'Social Research Committee' },
    beneficiaryGroup: {
      ar: 'الأسر المستحقة للمساعدة وكبار السن والباحثون عن توجيه.',
      en: 'Families eligible for assistance, the elderly, and those needing guidance.',
    },
    summary: {
      ar: 'تدرس الحالات الاجتماعية وتوثّقها قبل توجيه المساعدة، وتبني قاعدة بيانات موثوقة للأسر المستحقة.',
      en: 'Studies and documents social cases before directing aid, maintaining a trusted database of eligible families.',
    },
    programs: ['غرس', 'أوقف علمك', 'كبارنا ثروة', 'حفل المعايدة السنوي'],
    initiatives: [],
    projects: [],
    impactMetricId: 'cases_studied',
  },
  {
    slug: 'mosques',
    order: 5,
    name: { ar: 'لجنة المساجد والدور', en: 'Mosques & Houses Committee' },
    beneficiaryGroup: {
      ar: 'المساجد ودور تحفيظ القرآن والمرافق المرتبطة بها.',
      en: 'Mosques, Quran memorization houses, and their facilities.',
    },
    summary: {
      ar: 'تُعنى بعمارة المساجد وتنظيفها وصيانتها وتأهيلها لمرتاديها.',
      en: 'Care for construction, cleaning, maintenance, and upgrading of mosques.',
    },
    programs: [],
    initiatives: ['وطهر بيتي'],
    projects: [],
    impactMetricId: 'mosques_served',
  },
  {
    slug: 'hajj-umrah',
    order: 6,
    name: { ar: 'لجنة الحج والعمرة', en: 'Hajj & Umrah Committee' },
    beneficiaryGroup: {
      ar: 'الحجاج والمعتمرون وحفظة الأذكار.',
      en: 'Pilgrims and those memorizing daily remembrances.',
    },
    summary: {
      ar: 'تُسيّر قوافل الحج والعمرة وتدعم برامج تحفيظ الأذكار.',
      en: 'Runs Hajj and Umrah caravans and supports remembrance memorization programs.',
    },
    programs: ['قوافل', 'لبيك', 'مسابقة حفظ الأذكار'],
    initiatives: [],
    projects: [],
    impactMetricId: 'hajj_pilgrims_served',
  },
  {
    slug: 'health',
    order: 7,
    name: { ar: 'اللجنة الصحية', en: 'Health Committee' },
    beneficiaryGroup: {
      ar: 'المرضى وذوو الاحتياجات الصحية والمجتمع العام للتوعية.',
      en: 'Patients, those with medical needs, and the broader community for awareness.',
    },
    summary: {
      ar: 'توفّر الخدمات العلاجية والتوعوية والوقائية في تعاون مع مستشفيات وصيدليات شريكة.',
      en: 'Delivers treatment, awareness, and preventive services in cooperation with partner hospitals and pharmacies.',
    },
    programs: ['علاج رومه'],
    initiatives: [
      'أريس توصلها',
      'أمنيات عظماء',
      'رحمة',
      'من القلب إلى القلب (تبرع بالدم)',
      'صيدليتك في بيتك',
      'سلامتكم سعادتنا',
      'السلامة الشخصية للطفل',
      'التوعية بسرطان الثدي',
    ],
    projects: [],
    impactMetricId: 'health_cases_served',
  },
  {
    slug: 'orphans',
    order: 8,
    name: { ar: 'لجنة كفالة الأيتام', en: 'Orphan Sponsorship Committee' },
    beneficiaryGroup: {
      ar: 'الأيتام وأسرهم.',
      en: 'Orphans and their families.',
    },
    summary: {
      ar: 'تُنظّم كفالات شهرية وسنوية للأيتام وتتابع أحوالهم التعليمية والصحية.',
      en: 'Organizes monthly and annual sponsorships for orphans and follows up on their education and health.',
    },
    programs: ['كفالة شهرية', 'كفالة سنوية'],
    initiatives: [],
    projects: [],
    impactMetricId: 'orphans_sponsored',
  },
  {
    slug: 'debt-settlement',
    order: 9,
    name: { ar: 'لجنة سداد المديونيات', en: 'Debt Settlement Committee' },
    beneficiaryGroup: {
      ar: 'الغارمون من المحتاجين لسداد ديون مشروعة.',
      en: 'Indebted individuals in need of lawful debt relief.',
    },
    summary: {
      ar: 'تعمل على تفريج كرب الغارمين عبر صندوق مساهمات من المجتمع للمجتمع.',
      en: 'Relieves the indebted through a community-funded debt relief pool.',
    },
    programs: ['الناس للناس'],
    initiatives: [],
    projects: [],
    impactMetricId: 'debts_settled',
  },
  {
    slug: 'productive-families',
    order: 10,
    name: { ar: 'لجنة الأسر المنتجة', en: 'Productive Families Committee' },
    beneficiaryGroup: {
      ar: 'الأسر القادرة على الإنتاج المنزلي والحرفي.',
      en: 'Families capable of home production and crafts.',
    },
    summary: {
      ar: 'تحوّل مهارات الأسر إلى مصادر دخل مستدامة عبر ربطها بقناة بيع في متجر ساعد.',
      en: 'Turns family skills into sustainable income streams by connecting them to the Saed store.',
    },
    programs: ['نبض الوطن'],
    initiatives: [],
    projects: ['نبض الوطن'],
    impactMetricId: 'productive_families_active',
  },
  {
    slug: 'ramaq-sarah',
    order: 11,
    name: { ar: 'لجنة رمق سارة', en: 'Ramaq Sarah Committee' },
    beneficiaryGroup: {
      ar: 'المحتاجون للطعام والماء والرعاية الأساسية.',
      en: 'Those in need of food, water, and basic care.',
    },
    summary: pending(
      'السطر التعريفي الرسمي للجنة رمق سارة — يربط الاسم بالحديث النبوي: «في كل كبد رطبة أجر». بانتظار صياغة معتمدة من المؤسسة.',
      'Official lead paragraph linking the committee name to the Prophetic hadith "in every living creature is a reward". Pending official wording from the foundation.'
    ),
    programs: ['رمق سارة'],
    initiatives: [
      'إطعام',
      'لعيون جنودنا',
      'وفاء للوطن',
      'الأسرة والطفل',
      'طريق النور',
    ],
    projects: [],
    impactMetricId: 'ramaq_meals_served',
  },
];

export function getCommitteeBySlug(slug: string): Committee | undefined {
  return committees.find((c) => c.slug === slug);
}
