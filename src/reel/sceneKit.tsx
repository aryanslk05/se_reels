/* Building blocks for reel scenes. Scene space is 360 x 300.
   Everything animates with transform and opacity only. */
import type { ComponentChildren, FunctionComponent } from 'preact';

export const W = 360;
export const H = 300;

export interface SceneProps {
  step: number;
}
export type Scene = FunctionComponent<SceneProps>;

type From = 'up' | 'down' | 'left' | 'right' | 'pop' | 'fade';

/** Shows its children from step `s` (until step `u`, if given). */
export function At({ step, s, u, from = 'up', delay = 0, children }: { step: number; s: number; u?: number; from?: From; delay?: number; children: ComponentChildren }) {
  const on = step >= s && (u === undefined || step <= u);
  return (
    <g class={`sk sk-${from}${on ? ' on' : ''}`} style={delay ? { transitionDelay: on ? `${delay}ms` : '0ms' } : undefined} aria-hidden={!on}>
      {children}
    </g>
  );
}

/** Camera: pans/zooms the whole scene per step. map[step] = [x, y, scale]. */
export function Cam({ step, map, children }: { step: number; map: Record<number, [number, number, number]>; children: ComponentChildren }) {
  let v: [number, number, number] = [0, 0, 1];
  for (const k of Object.keys(map).map(Number).sort((a, b) => a - b)) if (step >= k) v = map[k];
  return (
    <g class="cam" style={{ transform: `translate(${v[0]}px, ${v[1]}px) scale(${v[2]})` }}>
      {children}
    </g>
  );
}

export function T({ x, y, children, size = 16, weight = 700, anchor = 'middle', fill = 'currentColor', display }: { x: number; y: number; children: ComponentChildren; size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; fill?: string; display?: boolean }) {
  return (
    <text x={x} y={y} font-size={size} font-weight={weight} text-anchor={anchor} fill={fill} dominant-baseline="central" font-family={display ? 'var(--font-display)' : 'var(--font-body)'}>
      {children}
    </text>
  );
}

type Tone = 'accent' | 'plain' | 'soft' | 'dark' | 'ok' | 'bad';
const toneFill: Record<Tone, string> = {
  accent: 'var(--u)',
  plain: 'var(--surface)',
  soft: 'var(--u-soft)',
  dark: 'var(--surface-2)',
  ok: 'color-mix(in srgb, var(--ok) 24%, var(--surface))',
  bad: 'color-mix(in srgb, var(--bad) 22%, var(--surface))',
};

/** A rounded card with an optional lucide icon and one or two lines of text. */
export function Card({ x, y, w, h, title, sub, icon: Icon, tone = 'plain', size = 15 }: { x: number; y: number; w: number; h: number; title: string; sub?: string; icon?: FunctionComponent<Record<string, unknown>>; tone?: Tone; size?: number }) {
  const ink = tone === 'accent' ? 'var(--u-ink)' : 'currentColor';
  const tx = Icon ? x + 38 : x + w / 2;
  const anchor = Icon ? 'start' : 'middle';
  const lines = title.split('\n');
  const cy = y + h / 2 - (sub ? 8 : 0) - ((lines.length - 1) * (size + 2)) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={toneFill[tone]} stroke={tone === 'accent' ? 'none' : 'var(--line)'} stroke-width={1.5} />
      {Icon && <Icon x={x + 10} y={y + h / 2 - 11} width={22} height={22} color={ink} stroke-width={2.2} aria-hidden="true" />}
      {lines.map((l, i) => (
        <T key={i} x={tx} y={cy + i * (size + 2)} size={size} anchor={anchor} fill={ink}>
          {l}
        </T>
      ))}
      {sub && (
        <T x={tx} y={cy + lines.length * (size + 2) + 2} size={12.5} weight={400} anchor={anchor} fill={tone === 'accent' ? 'var(--u-ink)' : 'var(--muted)'}>
          {sub}
        </T>
      )}
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, dash, color = 'currentColor', w = 2.4 }: { x1: number; y1: number; x2: number; y2: number; dash?: boolean; color?: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - Math.cos(a) * 9;
  const hy = y2 - Math.sin(a) * 9;
  const p1 = [hx + Math.cos(a + Math.PI / 2) * 5, hy + Math.sin(a + Math.PI / 2) * 5];
  const p2 = [hx + Math.cos(a - Math.PI / 2) * 5, hy + Math.sin(a - Math.PI / 2) * 5];
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} stroke-width={w} stroke-dasharray={dash ? '6 5' : undefined} stroke-linecap="round" />
      <path d={`M${x2} ${y2} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} Z`} fill={color} />
    </g>
  );
}

/** Dots that keep moving from (x1,y1) to (x2,y2): data, water, messages. */
export function Flow({ x1, y1, x2, y2, n = 3, dur = 1.6, r = 4.5, color = 'var(--u)' }: { x1: number; y1: number; x2: number; y2: number; n?: number; dur?: number; r?: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          cx={x1}
          cy={y1}
          r={r}
          fill={color}
          class="flow"
          style={{ '--dx': `${x2 - x1}px`, '--dy': `${y2 - y1}px`, animationDuration: `${dur}s`, animationDelay: `${(-dur * i) / n}s` } as Record<string, string>}
        />
      ))}
    </g>
  );
}

/** Rotates forever around its own centre. */
export function Spin({ children, dur = 6, rev }: { children: ComponentChildren; dur?: number; rev?: boolean }) {
  return (
    <g class="spin" style={{ animationDuration: `${dur}s`, animationDirection: rev ? 'reverse' : 'normal' }}>
      {children}
    </g>
  );
}

export function Bob({ children, dur = 2.4 }: { children: ComponentChildren; dur?: number }) {
  return (
    <g class="bob" style={{ animationDuration: `${dur}s` }}>
      {children}
    </g>
  );
}

/** Big heading at the top of a scene. */
export function Head({ step, s, u, children }: { step: number; s: number; u?: number; children: string }) {
  return (
    <At step={step} s={s} u={u} from="down">
      <T x={W / 2} y={26} size={21} weight={800} display>
        {children}
      </T>
    </At>
  );
}

/** Small round badge with a tick or cross. */
export function Mark({ x, y, ok = true, r = 13 }: { x: number; y: number; ok?: boolean; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ok ? 'var(--ok)' : 'var(--bad)'} />
      {ok ? (
        <path d={`M${x - r * 0.45} ${y} l${r * 0.32} ${r * 0.32} l${r * 0.6} -${r * 0.62}`} stroke="#fff" stroke-width={3} fill="none" stroke-linecap="round" stroke-linejoin="round" />
      ) : (
        <path d={`M${x - r * 0.4} ${y - r * 0.4} l${r * 0.8} ${r * 0.8} M${x + r * 0.4} ${y - r * 0.4} l-${r * 0.8} ${r * 0.8}`} stroke="#fff" stroke-width={3} stroke-linecap="round" />
      )}
    </g>
  );
}

/** A loop of nodes on a circle, lit up to `lit` (1-based). Used for cycles. */
export function Cycle({ cx, cy, r, labels, lit, step, s0, nodeW = 104, run, together }: { cx: number; cy: number; r: number; labels: string[]; lit: number; step: number; s0: number; nodeW?: number; run?: boolean; together?: boolean }) {
  const n = labels.length;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--line)" stroke-width={3} stroke-dasharray="4 7" />
      {run && (
        <g class="orbit" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy - r} r={7} fill="var(--u)" />
        </g>
      )}
      {labels.map((l, i) => {
        const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        const lines = l.split('\n').length;
        const h = lines > 1 ? 44 : 32;
        return (
          <At key={i} step={step} s={together ? s0 : s0 + i} delay={together ? i * 450 : 0} from="pop">
            <Card x={x - nodeW / 2} y={y - h / 2} w={nodeW} h={h} title={l} tone={i + 1 === lit ? 'accent' : 'plain'} size={13.5} />
          </At>
        );
      })}
    </g>
  );
}

/** Simple person figure (not a character): head + shoulders. */
export function Person({ x, y, s = 1, color = 'currentColor' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <circle cx={0} cy={-14} r={8} />
      <path d="M-14 12 Q-14 -3 0 -3 Q14 -3 14 12 Z" />
    </g>
  );
}

/** A document sheet with lines. */
export function Doc({ x, y, w = 44, h = 56, lines = 4, label }: { x: number; y: number; w?: number; h?: number; lines?: number; label?: string }) {
  return (
    <g>
      <path d={`M${x} ${y} h${w - 12} l12 12 v${h - 12} h-${w} Z`} fill="var(--surface)" stroke="currentColor" stroke-width={2} stroke-linejoin="round" />
      <path d={`M${x + w - 12} ${y} v12 h12`} fill="none" stroke="currentColor" stroke-width={2} />
      {Array.from({ length: lines }, (_, i) => (
        <line key={i} x1={x + 8} x2={x + w - (i % 2 ? 16 : 10)} y1={y + 20 + i * 8} y2={y + 20 + i * 8} stroke="var(--muted)" stroke-width={2.2} stroke-linecap="round" />
      ))}
      {label && (
        <T x={x + w / 2} y={y + h + 14} size={13}>
          {label}
        </T>
      )}
    </g>
  );
}
