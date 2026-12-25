import type { Unit } from './types';

export interface UnitMeta {
  n: number;
  title: string;
  short: string;
  color: string; // the unit's one strong colour
  ink: string; // readable text colour on top of `color`
  ready: boolean; // hidden until the unit is finished
  load: () => Promise<Unit>;
}

/* Units stay hidden (ready: false) until their content, scenes and checks are done. */
export const UNITS: UnitMeta[] = [
  { n: 1, title: 'Software process and agile', short: 'Process & Agile', color: '#F5A524', ink: '#1A1206', ready: true, load: () => import('./unit1').then((m) => m.default) },
  { n: 2, title: 'Requirements and system modeling', short: 'Requirements', color: '#2EC4A5', ink: '#04201A', ready: false, load: () => Promise.reject(new Error('Unit 2 is not ready')) },
  { n: 3, title: 'Architecture, design and implementation', short: 'Design', color: '#4D8DFF', ink: '#04122E', ready: false, load: () => Promise.reject(new Error('Unit 3 is not ready')) },
  { n: 4, title: 'Testing and evolution', short: 'Testing', color: '#FF6B57', ink: '#2A0B05', ready: false, load: () => Promise.reject(new Error('Unit 4 is not ready')) },
  { n: 5, title: 'Project management and quality', short: 'Management', color: '#A3D44B', ink: '#14200A', ready: false, load: () => Promise.reject(new Error('Unit 5 is not ready')) },
];

export const readyUnits = () => UNITS.filter((u) => u.ready);
export const unitMeta = (n: number) => UNITS.find((u) => u.n === n);

const cache = new Map<number, Promise<Unit>>();
export function loadUnit(n: number): Promise<Unit> {
  const m = unitMeta(n);
  if (!m || !m.ready) return Promise.reject(new Error('Unit not available'));
  let p = cache.get(n);
  if (!p) {
    p = m.load();
    p.catch(() => cache.delete(n));
    cache.set(n, p);
  }
  return p;
}
export const loadReadyUnits = () => Promise.all(readyUnits().map((u) => loadUnit(u.n)));

/** Topic id → unit number, e.g. "u1-ethics" → 1 */
export const unitOfTopic = (id: string) => Number(id.slice(1, id.indexOf('-')));
