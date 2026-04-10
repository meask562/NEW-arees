import * as React from 'react';
import { Eyebrow } from '@/components/editorial/primitives';
import {
  impactSamples,
  weeklyBriefing,
  weeklyBriefingTotal,
  type ImpactSample,
  type WeeklyBriefItem,
} from '@/data/impactSamples';
import type { Locale } from '@/data/types';

/**
 * V4 — Institutional Modern (Misk-style) stat constellation.
 * ---------------------------------------------------------------------------
 * Dark ink-deep panel with a grid of line-art icons + oversized figures +
 * an ink-300 accent rule under each stat. A direct rendition of the
 * reference layouts shown to the team, adapted to the Arees locked
 * palette (no lime/gold; only the brand green scale).
 *
 * ⚠ The numbers rendered here come from `impactSamples.ts` and are
 * MOCKUP placeholders — a visible disclaimer is shown under the grid.
 * When audited figures land in `metrics.json`, swap this component for
 * `MetricGrid` (see §6.1 of CLAUDE.md).
 */

/* ─── Icon set ─────────────────────────────────────────────────────── */

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

type IconName = ImpactSample['icon'];

function StatIcon({ name, className }: { name: IconName; className?: string }) {
  const props = {
    viewBox: '0 0 48 48',
    className,
    'aria-hidden': true,
    ...strokeProps,
  };
  switch (name) {
    case 'person-plus':
      return (
        <svg {...props}>
          <circle cx="19" cy="16" r="6" />
          <path d="M8 38c0-6 5-11 11-11s11 5 11 11" />
          <path d="M34 20v10M29 25h10" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...props}>
          <circle cx="24" cy="24" r="13" />
          <path d="M24 16v8l5 3" />
          <path d="M19 7h10" />
        </svg>
      );
    case 'document':
      return (
        <svg {...props}>
          <path d="M12 8h18l6 6v26H12z" />
          <path d="M30 8v6h6" />
          <path d="M17 22h14M17 28h14M17 34h9" />
        </svg>
      );
    case 'graduation':
      return (
        <svg {...props}>
          <path d="M4 20l20-9 20 9-20 9L4 20z" />
          <path d="M12 23v7c0 3 5 6 12 6s12-3 12-6v-7" />
          <path d="M40 22v10" />
        </svg>
      );
    case 'presentation':
      return (
        <svg {...props}>
          <rect x="6" y="8" width="36" height="22" rx="1" />
          <path d="M24 30v8M16 38h16" />
          <path d="M14 24l6-6 5 5 8-9" />
        </svg>
      );
    case 'group':
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="5" />
          <circle cx="32" cy="16" r="5" />
          <path d="M6 36c0-5 4.5-9 10-9s10 4 10 9" />
          <path d="M26 36c0-5 2-9 6-9s10 4 10 9" />
        </svg>
      );
    case 'handshake':
      return (
        <svg {...props}>
          <path d="M6 20l8-7 5 4 4-3 6 5 9-2 4 8-10 11-8-6-4 3-10-10z" />
          <path d="M22 24l5 4M27 20l5 4" />
        </svg>
      );
    case 'certificate':
      return (
        <svg {...props}>
          <circle cx="24" cy="20" r="10" />
          <path d="M18 27l-3 13 9-5 9 5-3-13" />
          <path d="M20 20l3 3 5-6" />
        </svg>
      );
    case 'group-plus':
      return (
        <svg {...props}>
          <circle cx="24" cy="14" r="5" />
          <circle cx="12" cy="20" r="4" />
          <circle cx="36" cy="20" r="4" />
          <path d="M14 40c0-5 4-10 10-10s10 5 10 10" />
          <path d="M4 36c0-3 3-7 8-7" />
          <path d="M44 36c0-3-3-7-8-7" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="24" cy="24" r="14" />
          <path d="M10 24h28M24 10c4 5 4 23 0 28M24 10c-4 5-4 23 0 28" />
        </svg>
      );
    case 'palette':
      return (
        <svg {...props}>
          <path d="M24 8C14 8 6 14 6 22c0 7 6 11 12 11 3 0 3 2 3 4s2 4 5 4c9 0 16-8 16-17S34 8 24 8z" />
          <circle cx="16" cy="20" r="1.8" />
          <circle cx="24" cy="16" r="1.8" />
          <circle cx="32" cy="20" r="1.8" />
          <circle cx="34" cy="28" r="1.8" />
        </svg>
      );
    case 'microphone':
      return (
        <svg {...props}>
          <rect x="19" y="6" width="10" height="22" rx="5" />
          <path d="M12 22v2c0 7 5 12 12 12s12-5 12-12v-2" />
          <path d="M24 36v6M18 42h12" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <path d="M10 42V12l14-4v34" />
          <path d="M24 18h14v24" />
          <path d="M15 16h3M15 22h3M15 28h3M15 34h3" />
          <path d="M29 24h3M29 30h3M29 36h3" />
        </svg>
      );
    default:
      return null;
  }
}

/* ─── StatConstellation (the big one) ──────────────────────────────── */

type StatConstellationProps = {
  locale: Locale;
  eyebrow?: { ar: string; en: string };
  title?: { ar: string; en: string };
  lead?: { ar: string; en: string };
  items?: ImpactSample[];
};

export function StatConstellation({
  locale,
  eyebrow,
  title,
  lead,
  items = impactSamples,
}: StatConstellationProps) {
  const isAr = locale === 'ar';

  const resolvedEyebrow = eyebrow ?? {
    ar: '٠٤ — لمحةٌ بالأرقام',
    en: '04 — Figures at a glance',
  };
  const resolvedTitle = title ?? {
    ar: 'إنجازاتُ أريس في منظومةٍ واحدة',
    en: "Arees's impact in a single constellation",
  };
  const resolvedLead = lead ?? {
    ar: 'لمحةٌ موجزة عن حجم النشاط المؤسسي عبر اللجان والبرامج والفعاليات — مقدَّمة كشبكةٍ بصرية واحدة على طراز المؤشّرات المؤسسية.',
    en: 'A compact readout of institutional activity across committees, programs, and events — presented as a single Misk-style constellation.',
  };

  return (
    <section className="relative overflow-hidden bg-ink-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(99,191,135,0.22) 0%, transparent 65%)',
        }}
      />
      <div className="container relative section-pad">
        <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-300">
              <span className="me-3 inline-block h-[2px] w-6 translate-y-[-4px] bg-ink-300 align-middle" />
              {isAr ? resolvedEyebrow.ar : resolvedEyebrow.en}
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
              {isAr ? resolvedTitle.ar : resolvedTitle.en}
            </h2>
            <p className="measure mt-6 text-base leading-relaxed text-white/70">
              {isAr ? resolvedLead.ar : resolvedLead.en}
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-10 gap-y-14 md:grid-cols-3 lg:grid-cols-6">
          {items.map((it) => (
            <li key={it.id} className="flex flex-col">
              <StatIcon
                name={it.icon}
                className="h-10 w-10 text-ink-200"
              />
              <span
                aria-hidden="true"
                className="mt-5 block h-[2px] w-10 bg-ink-300"
              />
              <p className="mt-5 font-bold leading-none tracking-tight text-white tnum text-[2.25rem] md:text-[2.5rem]">
                {isAr ? it.value.ar : it.value.en}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                {isAr ? it.label.ar : it.label.en}
              </p>
            </li>
          ))}
        </ul>

        {/* Mockup disclaimer — mirrors the ImagePlate mockup caption policy. */}
        <p className="mt-16 max-w-3xl rounded-2xl border border-white/15 bg-white/5 px-6 py-5 text-xs leading-relaxed text-white/60">
          {isAr
            ? 'هذه الأرقامُ نماذجُ توضيحية مؤقتة لأغراض العرض قبل الاعتماد، مطابقةٌ لسياسة الصور المؤقتة. ستُستبدَل بأرقامٍ مدقَّقة — مع منهجية العدّ والمصدر والمراجع — قبل إطلاق الموقع، وفق §٦ من دليل النزاهة المعلوماتية.'
            : 'These figures are temporary illustrative placeholders for the pre-approval preview, paralleling the mockup-imagery policy. They will be replaced by audited numbers — with methodology, source, and verifier — before launch, per §6 of the information-integrity guide.'}
        </p>
      </div>
    </section>
  );
}

/* ─── WeeklyBriefing (the pill-badge secondary variant) ────────────── */

type WeeklyBriefingProps = {
  locale: Locale;
  items?: WeeklyBriefItem[];
};

export function WeeklyBriefing({
  locale,
  items = weeklyBriefing,
}: WeeklyBriefingProps) {
  const isAr = locale === 'ar';
  const total = weeklyBriefingTotal;

  return (
    <section className="container section-pad">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Eyebrow>
            {isAr ? '٠٥ — نبضٌ أسبوعي' : '05 — Weekly pulse'}
          </Eyebrow>
          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-charcoal-500 md:text-5xl">
            {isAr
              ? 'إنجازُ أريس في أسبوعٍ واحد'
              : 'Arees in a single week'}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal-300">
            {isAr
              ? 'عيّنةٌ موجزة لنشاط الأسبوع الأول، يُقصد منها توضيح إيقاع العمل الميداني — مع الإبقاء على منطق التحقق لكل رقم قبل النشر النهائي.'
              : 'A brief sample of the opening week of activity, meant to convey the field-work rhythm — while preserving the verification rule for every number before permanent publication.'}
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <li
                key={it.id}
                className="flex items-center gap-4 rounded-full border border-paper-300 bg-paper-100 pe-5 ps-3 py-2"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink-500">
                  <StatIcon name={it.icon} className="h-6 w-6" />
                </span>
                <span className="flex min-w-0 items-baseline gap-3">
                  <span className="tnum text-lg font-bold text-ink-500">
                    {isAr ? it.value.ar : it.value.en}
                  </span>
                  <span className="truncate text-sm text-charcoal-400">
                    {isAr ? it.label.ar : it.label.en}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-6 rounded-3xl border border-ink-500/25 bg-ink-50 p-7">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-ink-500/40 text-ink-500">
              <StatIcon name="certificate" className="h-9 w-9" />
            </div>
            <div>
              <p className="tnum text-5xl font-bold leading-none text-ink-500">
                {isAr ? total.value.ar : total.value.en}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink-600">
                {isAr ? total.label.ar : total.label.en}
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-charcoal-300">
            {isAr
              ? 'أرقامٌ توضيحية مؤقتة — ستُستبدل بأرقامٍ مدقَّقة قبل الإطلاق وفق §٦ من دليل النزاهة المعلوماتية.'
              : 'Temporary illustrative figures — to be replaced by audited numbers before launch per §6 of the information-integrity guide.'}
          </p>
        </div>
      </div>
    </section>
  );
}
