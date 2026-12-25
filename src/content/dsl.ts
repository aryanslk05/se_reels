/* Tiny helpers to write diagrams compactly in content files. `s` = the step it appears in. */
import type { DItem } from './types.ts';

type Fill = 'accent' | 'soft' | 'none';
export const box = (s: number, x: number, y: number, w: number, h: number, label: string, fill?: Fill): DItem => ({ k: 'box', s, x, y, w, h, label, fill });
export const oval = (s: number, x: number, y: number, w: number, h: number, label: string): DItem => ({ k: 'oval', s, x, y, w, h, label });
export const actor = (s: number, x: number, y: number, label: string): DItem => ({ k: 'actor', s, x, y, label });
export const frame = (s: number, x: number, y: number, w: number, h: number, label?: string): DItem => ({ k: 'frame', s, x, y, w, h, label });
export const arr = (
  s: number,
  from: [number, number],
  to: [number, number],
  o: { label?: string; dash?: boolean; head?: 'arrow' | 'none' | 'triangle' | 'diamond'; via?: [number, number][] } = {}
): DItem => ({ k: 'arrow', s, from, to, ...o });
export const txt = (s: number, x: number, y: number, label: string, o: { anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean } = {}): DItem => ({ k: 'text', s, x, y, label, ...o });
export const life = (s: number, x: number, y1: number, y2: number): DItem => ({ k: 'lifeline', s, x, y1, y2 });
export const loop = (s: number, cx: number, cy: number, r: number, label?: string): DItem => ({ k: 'loop', s, cx, cy, r, label });
