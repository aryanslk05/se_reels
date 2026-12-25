/* Builds mock papers from the exam questions. Pure functions: tested in tests/unit/mock.test.ts */
import type { ExamQuestion, Unit } from './content/types.ts';

export interface Part {
  q: ExamQuestion;
  unit: number;
  label: string; // "1a"
}
export interface FullQ {
  n: number;
  parts: Part[];
  marks: number;
}

/** Small seeded random, so a paper stays the same while you write it. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

export function shuffle<T>(a: T[], r: () => number): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Pick questions whose marks add up exactly to `target`, from a pool, without reuse. */
export function pickToMarks(pool: { q: ExamQuestion; unit: number }[], target: number, used: Set<string>): { q: ExamQuestion; unit: number }[] | null {
  const avail = pool.filter((x) => !used.has(x.q.id) && x.q.marks <= target);
  const best: { q: ExamQuestion; unit: number }[] = [];
  const go = (i: number, left: number, cur: { q: ExamQuestion; unit: number }[]): boolean => {
    if (left === 0) {
      best.push(...cur);
      return true;
    }
    if (cur.length >= 3) return false;
    for (let k = i; k < avail.length; k++) {
      if (avail[k].q.marks <= left && go(k + 1, left - avail[k].q.marks, [...cur, avail[k]])) return true;
    }
    return false;
  };
  return go(0, target, []) ? best : null;
}

/** CIE style: 3 full questions of 15 marks each; answer any 2 (30 marks, 1 hour). */
export function buildCie(units: Unit[], seed: number): FullQ[] {
  const r = rng(seed);
  // CIE questions first so the real ones always appear, then the rest shuffled
  const all = units.flatMap((u) => u.topics.flatMap((t) => t.questions.map((q) => ({ q, unit: u.n }))));
  const pool = [...shuffle(all.filter((x) => x.q.tag === 'cie'), r), ...shuffle(all.filter((x) => x.q.tag !== 'cie'), r)];
  const used = new Set<string>();
  const out: FullQ[] = [];
  for (let n = 1; n <= 3; n++) {
    const pick = pickToMarks(pool, 15, used);
    if (!pick) break;
    pick.forEach((x) => used.add(x.q.id));
    out.push({ n, marks: 15, parts: pick.map((x, i) => ({ ...x, label: `${n}${'abc'[i]}` })) });
  }
  return out;
}

/** Semester-end style: 100 marks, two full questions (20 marks) per unit, answer one from each unit. */
export function buildSee(units: Unit[], seed: number): FullQ[] {
  const r = rng(seed);
  const out: FullQ[] = [];
  let n = 1;
  for (const u of units) {
    const pool = shuffle(u.topics.flatMap((t) => t.questions.map((q) => ({ q, unit: u.n }))), r);
    const used = new Set<string>();
    for (let k = 0; k < 2; k++) {
      const pick = pickToMarks(pool, 20, used) || pickToMarks(pool, 15, used);
      if (!pick) continue;
      pick.forEach((x) => used.add(x.q.id));
      out.push({ n, marks: pick.reduce((s, x) => s + x.q.marks, 0), parts: pick.map((x, i) => ({ ...x, label: `${n}${'abc'[i]}` })) });
      n++;
    }
  }
  return out;
}
