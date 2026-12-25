/* Progress saved in localStorage, versioned, and safe when storage is blocked. */
import { useEffect, useState } from 'preact/hooks';

const KEY = 'se-reels';
const VERSION = 1;

export interface Settings {
  theme: 'dark' | 'light';
  captions: boolean;
  music: boolean;
  voice: boolean;
  speed: number;
  game: boolean;
}

export interface Progress {
  v: number;
  seen: Record<string, number>; // topic id → time the reel was finished
  quiz: Record<string, { r: number; w: number; last: number }>; // topic id → right/wrong counts
  saved: string[]; // topic ids saved with a double tap
  cards: Record<string, { box: number; due: number }>; // "topicId#n" → Leitner box + due time
  written: Record<string, { got: number; of: number; at: number }>; // question id → self score
  mocks: { at: number; kind: string; got: number; of: number }[];
  xp: number;
  streak: { day: string; count: number };
  last?: { href: string; label: string; at: number };
  settings: Settings;
}

const fresh = (): Progress => ({
  v: VERSION,
  seen: {},
  quiz: {},
  saved: [],
  cards: {},
  written: {},
  mocks: [],
  xp: 0,
  streak: { day: '', count: 0 },
  settings: { theme: 'dark', captions: true, music: true, voice: true, speed: 1, game: false },
});

export let storageOk = true;

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object' || p.v !== VERSION) return migrate(p);
    const base = fresh();
    return { ...base, ...p, settings: { ...base.settings, ...(p.settings || {}) } };
  } catch {
    storageOk = false;
    return fresh();
  }
}

/** Future versions: convert old data here instead of throwing it away. */
function migrate(old: unknown): Progress {
  const p = fresh();
  if (old && typeof old === 'object' && 'settings' in old) {
    try {
      Object.assign(p.settings, (old as Progress).settings);
    } catch {
      /* keep defaults */
    }
  }
  return p;
}

let state: Progress = load();
const subs = new Set<() => void>();
let saveTimer = 0;

function persist() {
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      storageOk = true;
    } catch {
      storageOk = false;
    }
  }, 120);
}
addEventListener('pagehide', () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* blocked */
  }
});

export const get = () => state;

export function update(fn: (p: Progress) => void) {
  const next: Progress = structuredClone(state);
  fn(next);
  state = next;
  persist();
  subs.forEach((s) => s());
}

export function useProgress(): Progress {
  const [, set] = useState(0);
  useEffect(() => {
    const s = () => set((n) => n + 1);
    subs.add(s);
    return () => void subs.delete(s);
  }, []);
  return state;
}

/* ---------- actions ---------- */
const today = () => new Date().toISOString().slice(0, 10);

function touchStreak(p: Progress) {
  const d = today();
  if (p.streak.day === d) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  p.streak = { day: d, count: p.streak.day === y ? p.streak.count + 1 : 1 };
}

export function addXp(n: number) {
  update((p) => {
    p.xp += n;
    touchStreak(p);
  });
}

export function markSeen(topicId: string) {
  update((p) => {
    if (!p.seen[topicId]) p.xp += 10;
    p.seen[topicId] = Date.now();
    touchStreak(p);
  });
}

export function recordQuiz(topicId: string, right: boolean) {
  update((p) => {
    const q = p.quiz[topicId] || { r: 0, w: 0, last: 0 };
    if (right) q.r++;
    else q.w++;
    q.last = Date.now();
    p.quiz[topicId] = q;
    if (right) p.xp += 5;
    touchStreak(p);
  });
}

export function toggleSaved(topicId: string): boolean {
  let now = false;
  update((p) => {
    const i = p.saved.indexOf(topicId);
    if (i >= 0) p.saved.splice(i, 1);
    else {
      p.saved.push(topicId);
      now = true;
    }
  });
  return now;
}

export function setLast(href: string, label: string) {
  update((p) => {
    p.last = { href, label, at: Date.now() };
  });
}

export function setSetting<K extends keyof Settings>(k: K, v: Settings[K]) {
  update((p) => {
    p.settings[k] = v;
  });
  if (k === 'theme') applyTheme();
}

export function applyTheme() {
  document.documentElement.dataset.theme = state.settings.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.settings.theme === 'light' ? '#f6f4ef' : '#0f0f11');
}

export function resetProgress() {
  const s = state.settings;
  state = fresh();
  state.settings = s;
  persist();
  subs.forEach((f) => f());
}

/* ---------- flashcards: Leitner boxes ---------- */
const DAY = 864e5;
const INTERVAL = [0, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY];

export function gradeCard(id: string, knew: boolean) {
  update((p) => {
    const c = p.cards[id] || { box: 0, due: 0 };
    c.box = knew ? Math.min(4, c.box + 1) : 0;
    c.due = Date.now() + (knew ? INTERVAL[c.box] : 0);
    p.cards[id] = c;
    if (knew) p.xp += 2;
    touchStreak(p);
  });
}

/* ---------- derived ---------- */
/** Topic weakness: more wrong than right answers recently. Higher = weaker. */
export function weakness(p: Progress, topicId: string): number {
  const q = p.quiz[topicId];
  if (!q) return 0;
  return q.w - q.r * 0.6;
}
