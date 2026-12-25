/* "How much time do you have?" → an ordered study list, most important first. */
import type { Unit } from './content/types';
import { weakness, type Progress } from './store';

export interface PlanItem {
  kind: 'reel' | 'written' | 'cards' | 'mock' | 'cheat';
  label: string;
  sub: string;
  href: string;
  min: number;
  done: boolean;
}

export const BUDGETS = [
  { min: 15, label: '15 min' },
  { min: 60, label: '1 hr' },
  { min: 180, label: '3 hrs' },
  { min: 480, label: '8 hrs' },
  { min: 720, label: '12 hrs' },
];

export function buildPlan(units: Unit[], p: Progress, budget: number): PlanItem[] {
  const topics = units.flatMap((u) => u.topics.map((t, i) => ({ u, t, i })));
  // weak and unseen topics first inside each importance level
  const rank = (x: (typeof topics)[number]) => -x.t.importance * 100 - weakness(p, x.t.id) * 10 - (p.seen[x.t.id] ? 0 : 5);
  const sorted = [...topics].sort((a, b) => rank(a) - rank(b));
  const reel = (x: (typeof topics)[number]): PlanItem => ({
    kind: 'reel',
    label: x.t.title,
    sub: x.t.reel ? `Reel + quick check · Unit ${x.u.n}` : `Exam points + diagram · Unit ${x.u.n}`,
    href: x.t.reel ? `#/reel/${x.u.n}/${x.i}` : `#/topic/${x.t.id}`,
    min: 2,
    done: !!p.seen[x.t.id],
  });
  const qs = topics.flatMap((x) => x.t.questions.map((q) => ({ ...x, q })));
  const written = (x: (typeof qs)[number]): PlanItem => ({
    kind: 'written',
    label: x.q.q.length > 90 ? x.q.q.slice(0, 88) + '…' : x.q.q,
    sub: `${x.q.marks} marks · ${x.q.tag === 'cie' ? 'Asked in CIE' : x.q.tag === 'likely' ? 'Likely' : 'Read once'}`,
    href: `#/written/${x.u.n}?q=${x.q.id}`,
    min: Math.round(x.q.marks * 1.6),
    done: !!p.written[x.q.id],
  });

  const candidates: PlanItem[] = [];
  const must = sorted.filter((x) => x.t.importance === 3);
  const should = sorted.filter((x) => x.t.importance === 2);
  const once = sorted.filter((x) => x.t.importance === 1);
  // short sessions: undone first, so a 15-minute plan always teaches something new
  const undoneFirst = (a: PlanItem, b: PlanItem) => Number(a.done) - Number(b.done);
  candidates.push(...must.map(reel).sort(undoneFirst));
  if (budget <= 15) candidates.push(...units.map((u) => ({ kind: 'cards' as const, label: `Flashcards: Unit ${u.n}`, sub: 'Due cards first', href: `#/cards/${u.n}`, min: 5, done: false })));
  candidates.push(...qs.filter((x) => x.q.tag === 'cie').map(written).sort(undoneFirst));
  candidates.push(...should.map(reel).sort(undoneFirst));
  if (budget > 15) candidates.push(...units.map((u) => ({ kind: 'cards' as const, label: `Flashcards: Unit ${u.n}`, sub: 'Due cards first', href: `#/cards/${u.n}`, min: 8, done: false })));
  candidates.push(...qs.filter((x) => x.q.tag === 'likely' && x.t.importance === 3).map(written).sort(undoneFirst));
  if (budget >= 180) candidates.push({ kind: 'mock', label: 'CIE mock test', sub: '30 marks · answer any 2 of 3', href: '#/mock/cie', min: 60, done: false });
  candidates.push(...units.map((u) => ({ kind: 'cheat' as const, label: `Cheat sheet: Unit ${u.n}`, sub: 'Read once before the exam', href: `#/cheat/${u.n}`, min: 10, done: false })));
  candidates.push(...once.map(reel));
  candidates.push(...qs.filter((x) => x.q.tag !== 'cie' && !(x.q.tag === 'likely' && x.t.importance === 3)).map(written));

  const out: PlanItem[] = [];
  let used = 0;
  for (const c of candidates) {
    if (used + c.min > budget) continue;
    out.push(c);
    used += c.min;
  }
  return out;
}
