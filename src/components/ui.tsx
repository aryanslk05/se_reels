import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { ChevronLeft, Star, X } from 'lucide-preact';
import type { Importance, Tag as TagT } from '../content/types';
import { back } from '../router';

export function Stars({ n, label = true }: { n: Importance; label?: boolean }) {
  const text = n === 3 ? 'Must do' : n === 2 ? 'Should do' : 'Read once';
  return (
    <span class="stars" title={text} aria-label={label ? `Importance: ${text}` : undefined} role={label ? 'img' : undefined}>
      {[1, 2, 3].map((i) => (
        <Star key={i} size={14} fill={i <= n ? 'currentColor' : 'none'} class={i <= n ? '' : 'off'} aria-hidden="true" />
      ))}
    </span>
  );
}

export function QTag({ tag, paper }: { tag: TagT; paper?: string }) {
  if (tag === 'cie') return <span class="tag cie">Asked in CIE{paper ? ` · ${paper}` : ''}</span>;
  if (tag === 'likely') return <span class="tag likely">Likely</span>;
  return <span class="tag">Read once</span>;
}

/** Circular progress ring. Animated by rotating a pre-drawn arc is not needed: dashoffset set once. */
export function Ring({ value, size = 56, stroke = 6, color = 'var(--u)', children }: { value: number; size?: number; stroke?: number; color?: string; children?: ComponentChildren }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div class="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" stroke-width={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} stroke-width={stroke} stroke-linecap="round" stroke-dasharray={`${c * v} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div class="ring-in">{children}</div>
    </div>
  );
}

export function TopBar({ title, sub, fallback = '#/', right }: { title: string; sub?: string; fallback?: string; right?: ComponentChildren }) {
  return (
    <header class="topbar">
      <button class="icon-btn" aria-label="Back" onClick={() => back(fallback)}>
        <ChevronLeft />
      </button>
      <div class="grow">
        {sub && <div class="eyebrow">{sub}</div>}
        <h1 class="topbar-title">{title}</h1>
      </div>
      {right}
    </header>
  );
}

export function Sheet({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ComponentChildren; label: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  if (!open) return null;
  return (
    <>
      <div class="sheet-back" onClick={onClose} />
      <div class="sheet" role="dialog" aria-modal="true" aria-label={label}>
        <div class="row between">
          <div class="sheet-grip" />
        </div>
        <button class="icon-btn sheet-x" aria-label="Close" onClick={onClose}>
          <X />
        </button>
        {children}
      </div>
    </>
  );
}

/* ---------- toast: short, never blocks ---------- */
let pushToast: (s: string) => void = () => {};
export const toast = (s: string) => pushToast(s);
export function Toaster() {
  const [msg, setMsg] = useState<{ s: string; k: number } | null>(null);
  useEffect(() => {
    let t = 0;
    pushToast = (s) => {
      setMsg({ s, k: Date.now() });
      clearTimeout(t);
      t = window.setTimeout(() => setMsg(null), 2300);
    };
  }, []);
  return msg ? (
    <div class="toast" key={msg.k} role="status">
      {msg.s}
    </div>
  ) : null;
}

export function Loading({ label = 'Loading' }: { label?: string }) {
  return (
    <div class="loading" role="status">
      <span class="sr">{label}</span>
      <i />
      <i />
      <i />
    </div>
  );
}

export function Failed({ retry }: { retry: () => void }) {
  return (
    <div class="card stack">
      <h2>Could not load this unit</h2>
      <p class="muted">You may be offline and this unit was not saved yet. Connect once and open it again.</p>
      <button class="btn primary" onClick={retry}>
        Try again
      </button>
    </div>
  );
}

/** Shuffle with a fixed seed so options stay in the same place while answering. */
export function seededOrder(n: number, seed: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = Math.abs(h) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}
