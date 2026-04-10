# موقع مؤسسة أريس الوقفية · Arees Waqf Foundation

إعادة تصميم موقع `arees.org.sa` — موقع موحَّد ثنائي اللغة (عربي RTL افتراضي، إنجليزي ثانوي).
المرجع التوجيهي الكامل في [`CLAUDE.md`](./CLAUDE.md).

> **الإصدار الحالي:** V4 — *Institutional Modern* (Misk-style)
> أبيض نقي · أخضر أريس `#006D3A` · IBM Plex Sans Arabic + Inter

---

## ✅ ما الجاهز في هذا البناء

- **الهوية البصرية:** نظام V4 كامل (لوحة بيضاء، شعار أريس، دوال مرنة، بدون كاروسيلات أو ذهبي).
- **المرساة البرندية:** H1 حرفي «من الكفاف ← الكفاءة» + الرسالة كاملة.
- **البنية الكاملة:** الصفحة الرئيسية · من نحن (+ الحوكمة + التقارير) · اللجان الإحدى عشرة (فهرس + تفاصيل) · البرامج · المبادرات · المشاريع · الأوقاف (+ رومه) · المتاجر الثلاثة · الأخبار · الشركاء · اتصل بنا · التبرّع · التطوّع.
- **القسم البصري "إنجازات أريس":** لوحة `StatConstellation` بأسلوب Misk على خلفية خضراء داكنة + قسم "النبض الأسبوعي" على غرار المطبوعات الرسمية (أرقام توضيحية مؤقتة بانتظار التدقيق).
- **الصور:** كل `ImagePlate` محمّل بصور تخيّلية مؤقتة (Unsplash) مع تسمية واضحة "mockup مؤقتة قبل وصول الصورة المرخّصة" — مطابقة لسياسة §١١ من `CLAUDE.md`.
- **النزاهة المعلوماتية:** كل رقم مؤقت مرفق بإشعار صريح بأنه سيُستبدل بأرقام مدقَّقة قبل الإطلاق.
- **الأداء والاختبارات:** `pnpm typecheck` و`pnpm lint` و`pnpm build` كلّها خضراء. ٦٥ صفحة مولَّدة ثابتة.

## 🚧 ما لا يزال معلَّقًا (ينتظر الإدارة)

- أسماء الصناديق الوقفية التسعة.
- السطر التعريفي الرسمي للجنة رمق سارة.
- تصنيف "احتضان الأسرة" (برنامج/مبادرة/مشروع).
- تاريخ نشر التقارير السنوية.
- الصور المرخَّصة الحقيقية.
- الأرقام المدقَّقة للمقاييس المؤسسية.

---

## الحزمة التقنية

- **Framework:** Next.js 14 (App Router) + TypeScript strict
- **i18n:** next-intl — `ar` افتراضي RTL، `en` ثانوي
- **التنسيق:** Tailwind CSS + CSS Logical Properties
- **الخطوط:** IBM Plex Sans Arabic (عربي) · Inter (لاتيني) — self-hosted via `next/font`
- **الأيقونات:** lucide-react + أيقونات SVG مرسومة يدويًا في `StatConstellation`
- **البناء:** 65 صفحة ثابتة (SSG) — لا يحتاج سيرفر Node عند النشر

---

## 🖥️ التشغيل محليًا

```bash
pnpm install
pnpm dev       # يعمل على http://localhost:3000
pnpm build     # بناء إنتاجي
pnpm start     # تشغيل البناء الإنتاجي
pnpm lint      # ESLint
pnpm typecheck # TypeScript strict
```

---

## 🚀 النشر على GitHub + Vercel

الطريقة الأسرع لعرض الموقع على مجلس إدارة المؤسسة:

### 1) رفع المشروع إلى GitHub

```bash
# من داخل مجلد المشروع
git init
git add .
git commit -m "feat: V4 institutional modern — full pre-board build"
git branch -M main

# أنشئ مستودعًا جديدًا (خاصًا أو عامًا) في حساب GitHub الخاص بك،
# ثم استبدل YOUR_USERNAME/arees-waqf بعنوانه واستخدم:
git remote add origin https://github.com/YOUR_USERNAME/arees-waqf.git
git push -u origin main
```

### 2) النشر على Vercel (خطوات واحدة)

1. افتح <https://vercel.com/new> وسجّل الدخول بحساب GitHub.
2. اضغط **Import Project** واختر المستودع الذي رفعته للتوّ.
3. اتركْ كل الإعدادات الافتراضية كما هي (Framework: **Next.js**، Build: `pnpm build`).
4. اضغط **Deploy**.
5. خلال دقيقتين سيعطيك Vercel رابطًا علنيًا من نوع `https://arees-waqf.vercel.app` — هذا هو الرابط الذي ترسله إلى أعضاء مجلس النظارة.

> 💡 **نصيحة:** يمكنك بعد ذلك ربط نطاق مخصَّص (مثل `preview.arees.org.sa`) من لوحة Vercel في أقل من دقيقة.

### 3) التحديثات اللاحقة

أي تغيير تدفعه إلى `main` سيعيد Vercel نشره تلقائيًا. لا حاجة لأي خطوة يدوية.

---

## هيكل المشروع

```
src/
├── app/[locale]/              ← صفحات Next.js (ar + en)
│   ├── page.tsx               ← الرئيسية
│   ├── about/                 ← من نحن + الحوكمة + التقارير
│   ├── committees/            ← 11 لجنة
│   ├── endowments/            ← الأوقاف + رومه
│   ├── stores/                ← 3 متاجر
│   ├── programs/ initiatives/ projects/
│   ├── news/ partners/ contact/ donate/ volunteer/
│   └── design/                ← showcase للنظام البصري
├── components/
│   ├── brand/arees-mark.tsx   ← شعار أريس (SVG inline)
│   ├── editorial/primitives   ← Eyebrow · PullQuote · ImagePlate …
│   ├── layout/                ← site-header · site-footer · language-switcher
│   ├── sections/              ← MetricGrid · StatConstellation · WeeklyBriefing …
│   └── ui/                    ← shadcn-style Button · Card · Input · Badge
├── data/                      ← مصادر المحتوى المنظَّم
│   ├── committees.ts          ← الـ11 لجنة المعتمدة
│   ├── programs.ts            ← البرامج + المبادرات + المشاريع
│   ├── endowments.ts          ← الـ9 صناديق (placeholders) + رومه
│   ├── stores.ts              ← المتاجر الثلاثة
│   ├── impactSamples.ts       ← أرقام توضيحية مؤقتة (StatConstellation)
│   └── …
├── design/tokens.ts           ← ألوان + مقاييس + خطوط (V4)
├── i18n/                      ← إعدادات next-intl
└── lib/                       ← utilities + metrics helpers
public/
└── brand/                     ← ملفات شعار Arees (SVG)
```

---

## قواعد النزاهة المعلوماتية (مختصر)

1. **الأرقام:** كل مقياس دائم يجب أن يمرّ عبر `metrics.json` مستوفيًا الحقول التسعة من §٦.١ في `CLAUDE.md`. الأرقام الظاهرة حاليًا في `StatConstellation` و`WeeklyBriefing` **نماذج توضيحية** مؤقتة مع تسمية صريحة.
2. **الصور:** الصور الحالية Unsplash mockups بتسمية "mockup مؤقتة". ستُستبدل بصور مرخَّصة قبل الإطلاق.
3. **الأسماء والشعارات:** لا شعار شريك ولا اسم وقف دون توثيق رسمي. الـ9 صناديق معروضة كـpending حتى تصلنا من الإدارة.
4. **التقارير السنوية:** `/about/reports` مبنية مع حالة "قيد الإعداد" — الصفحة لا تُخفى.

---

## المراجع

- [`CLAUDE.md`](./CLAUDE.md) — دليل التوجيه التفصيلي.
- [`brand.md`](./brand.md) — توثيق اللون الأساسي واستخراجه.
- [`content-audit.md`](./content-audit.md) — تدقيق المحتوى من الموقع القديم.
- [`metrics.json`](./metrics.json) — قاعدة المقاييس (فارغة حتى تصل الأرقام المدقَّقة).

---

> موقع يُعرض قبل إطلاقه للمراجعة — كلُّ الصور والأرقام التي تظهر الآن مؤقتة، وستُستبدل بمحتوى رسمي مدقَّق قبل النشر العام.
