/**
 * Illustrative impact figures — MOCKUP ONLY.
 * ---------------------------------------------------------------------------
 * These numbers are presentation-phase placeholders, parallel to the
 * mockup imagery policy approved for the pre-board preview. They do NOT
 * satisfy CLAUDE.md §6.1 (which requires the full 9 verified fields in
 * `metrics.json` before a number can appear in a permanent release).
 *
 * The `StatConstellation` section that consumes this file ALWAYS renders
 * a visible caption telling the reader the figures are illustrative and
 * will be replaced by audited numbers before launch — exactly the way
 * Unsplash photos are labelled "mockup pending licensed replacement".
 *
 * When the foundation delivers verified figures, move them into
 * `metrics.json`, switch the section to use `MetricGrid`, and delete
 * this file.
 */

export type ImpactSample = {
  id: string;
  icon:
    | 'person-plus'
    | 'clock'
    | 'document'
    | 'graduation'
    | 'presentation'
    | 'group'
    | 'handshake'
    | 'certificate'
    | 'group-plus'
    | 'globe'
    | 'palette'
    | 'microphone'
    | 'building';
  /** Pre-formatted display value (Arabic-indic for AR, western for EN). */
  value: { ar: string; en: string };
  label: { ar: string; en: string };
};

export const impactSamples: ImpactSample[] = [
  {
    id: 'registered-events',
    icon: 'person-plus',
    value: { ar: '+٤٥٣ ألف', en: '453K+' },
    label: {
      ar: 'مسجَّل في فعاليات ومحافل المؤسسة',
      en: 'Registered in foundation events and gatherings',
    },
  },
  {
    id: 'training-hours',
    icon: 'clock',
    value: { ar: '+١ مليون', en: '1M+' },
    label: {
      ar: 'ساعةٌ تدريبية مقدَّمة من برامج وفعاليات المؤسسة',
      en: 'Training hours delivered across foundation programs',
    },
  },
  {
    id: 'programs-delivered',
    icon: 'document',
    value: { ar: '٣٧٠', en: '370' },
    label: {
      ar: 'برنامجٌ مقدَّم من مسارات وجهات المؤسسة',
      en: 'Programs delivered across foundation tracks',
    },
  },
  {
    id: 'graduates',
    icon: 'graduation',
    value: { ar: '٧٨٦', en: '786' },
    label: {
      ar: 'خرّيجٌ من برامج المؤسسة',
      en: 'Graduates of foundation programs',
    },
  },
  {
    id: 'workshops',
    icon: 'presentation',
    value: { ar: '١٧٨٦', en: '1,786' },
    label: {
      ar: 'ورشةُ عملٍ مقدَّمة من مسارات وجهات المؤسسة',
      en: 'Workshops delivered across foundation tracks',
    },
  },
  {
    id: 'beneficiaries',
    icon: 'group',
    value: { ar: '+٥٠٦ آلاف', en: '506K+' },
    label: {
      ar: 'مستفيدٌ من مسارات وجهات المؤسسة',
      en: 'Beneficiaries across foundation tracks',
    },
  },
  {
    id: 'volunteers',
    icon: 'handshake',
    value: { ar: '١٢٤١', en: '1,241' },
    label: {
      ar: 'متطوِّعٌ مشاركٌ في برامج وفعاليات المؤسسة',
      en: 'Volunteers active in foundation programs',
    },
  },
  {
    id: 'certificates',
    icon: 'certificate',
    value: { ar: '+٢٦٨ ألف', en: '268K+' },
    label: {
      ar: 'شهادةٌ تدريبية صادرة عن برامج المؤسسة',
      en: 'Training certificates issued by foundation programs',
    },
  },
  {
    id: 'visitors',
    icon: 'group-plus',
    value: { ar: '+٥٣٥ ألف', en: '535K+' },
    label: {
      ar: 'زائرٌ لفعاليات ومحافل المؤسسة',
      en: 'Visitors to foundation events and gatherings',
    },
  },
  {
    id: 'partners-network',
    icon: 'globe',
    value: { ar: '٩', en: '9' },
    label: {
      ar: 'شركاءٌ رسميون في المنظومة',
      en: 'Official partners in the ecosystem',
    },
  },
  {
    id: 'productive-families',
    icon: 'palette',
    value: { ar: '٣٠٨', en: '308' },
    label: {
      ar: 'أسرةٌ منتجةٌ مدعومة من برامج المؤسسة',
      en: 'Productive families supported by foundation programs',
    },
  },
  {
    id: 'speakers',
    icon: 'microphone',
    value: { ar: '٢٠٣٥', en: '2,035' },
    label: {
      ar: 'متحدِّثٌ في فعاليات ومحافل المؤسسة',
      en: 'Speakers at foundation events and gatherings',
    },
  },
  {
    id: 'startups',
    icon: 'building',
    value: { ar: '+١٥٠٥', en: '1,505+' },
    label: {
      ar: 'شركةٌ ناشئة مدعومة من برامج المؤسسة',
      en: 'Startups supported by foundation programs',
    },
  },
];

/**
 * A smaller "weekly briefing" set inspired by the Arees/Roumah
 * printed infographic — same mockup discipline applies.
 */
export type WeeklyBriefItem = {
  id: string;
  icon: ImpactSample['icon'];
  value: { ar: string; en: string };
  label: { ar: string; en: string };
};

export const weeklyBriefing: WeeklyBriefItem[] = [
  {
    id: 'food-packages',
    icon: 'document',
    value: { ar: '٣٨', en: '38' },
    label: { ar: 'موادُّ غذائية', en: 'Food supplies' },
  },
  {
    id: 'meat-distribution',
    icon: 'certificate',
    value: { ar: '٣٨', en: '38' },
    label: { ar: 'اللحوم', en: 'Meat distribution' },
  },
  {
    id: 'families-received',
    icon: 'person-plus',
    value: { ar: '٣٧', en: '37' },
    label: { ar: 'استقبالُ أسر', en: 'Families received' },
  },
  {
    id: 'food-baskets',
    icon: 'group',
    value: { ar: '٣٥', en: '35' },
    label: { ar: 'سلَّاتٌ غذائية', en: 'Food baskets' },
  },
  {
    id: 'rehab',
    icon: 'graduation',
    value: { ar: '٣٢', en: '32' },
    label: { ar: 'برنامجُ تأهيل', en: 'Rehabilitation track' },
  },
  {
    id: 'rent',
    icon: 'building',
    value: { ar: '٨', en: '8' },
    label: { ar: 'سدادُ إيجارات', en: 'Rent settlements' },
  },
  {
    id: 'financial-aid',
    icon: 'handshake',
    value: { ar: '٦', en: '6' },
    label: { ar: 'مساعدةٌ مالية', en: 'Financial aid' },
  },
  {
    id: 'home-furniture',
    icon: 'palette',
    value: { ar: '٥', en: '5' },
    label: { ar: 'أثاثُ منازل', en: 'Home furniture' },
  },
  {
    id: 'wedding-support',
    icon: 'presentation',
    value: { ar: '٥', en: '5' },
    label: { ar: 'إعانةُ زواج', en: 'Wedding support' },
  },
  {
    id: 'training-sessions',
    icon: 'microphone',
    value: { ar: '٤', en: '4' },
    label: { ar: 'دوراتٌ تدريبية', en: 'Training sessions' },
  },
  {
    id: 'vehicles',
    icon: 'globe',
    value: { ar: '٣', en: '3' },
    label: { ar: 'شراءُ وصيانةُ سيارات', en: 'Vehicle purchase & service' },
  },
  {
    id: 'productive-home',
    icon: 'group-plus',
    value: { ar: '٣', en: '3' },
    label: { ar: 'أسرٌ منتجة', en: 'Productive families' },
  },
];

export const weeklyBriefingTotal = {
  value: { ar: '٣٤٩', en: '349' },
  label: {
    ar: 'خِدمةً خلال الأسبوع الأول',
    en: 'Services in the opening week',
  },
};
