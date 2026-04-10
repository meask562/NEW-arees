/**
 * فهارس البرامج والمبادرات والمشاريع — مُشتَقّة آليًا من committees.ts.
 * كل عنصر يحمل اسمه + اللجنة الأم (للربط الداخلي في الواجهة).
 */

import { committees } from './committees';

export type IndexEntry = {
  name: string;
  committeeSlug: string;
  committeeName: { ar: string; en: string };
};

function build(kind: 'programs' | 'initiatives' | 'projects'): IndexEntry[] {
  const entries: IndexEntry[] = [];
  for (const c of committees) {
    for (const name of c[kind]) {
      entries.push({
        name,
        committeeSlug: c.slug,
        committeeName: c.name,
      });
    }
  }
  return entries;
}

export const programs: IndexEntry[] = build('programs');
export const initiatives: IndexEntry[] = build('initiatives');
export const projects: IndexEntry[] = build('projects');
