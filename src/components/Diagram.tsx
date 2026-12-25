import { useEffect, useRef, useState } from 'preact/hooks';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-preact';
import type { DItem, Diagram as D } from '../content/types';

let uid = 0;
const LH = 15; // label line height

function Label({ x, y, text, size = 13, bold, anchor = 'middle', fill }: { x: number; y: number; text: string; size?: number; bold?: boolean; anchor?: string; fill?: string }) {
  const lines = text.split('\n');
  const top = y - ((lines.length - 1) * LH) / 2;
  return (
    <text x={x} y={top} font-size={size} font-weight={bold ? 700 : 400} text-anchor={anchor} dominant-baseline="central" fill={fill || 'currentColor'}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} y={top + i * LH}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

function Item({ it, id }: { it: DItem; id: string }) {
  switch (it.k) {
    case 'box': {
      const fill = it.fill === 'accent' ? 'var(--u)' : it.fill === 'soft' ? 'var(--u-soft)' : it.fill === 'none' ? 'none' : 'var(--surface)';
      const ink = it.fill === 'accent' ? 'var(--u-ink)' : undefined;
      return (
        <g>
          <rect x={it.x} y={it.y} width={it.w} height={it.h} rx={7} fill={fill} stroke="currentColor" stroke-width={1.5} class="d-shape" />
          <Label x={it.x + it.w / 2} y={it.y + it.h / 2} text={it.label} fill={ink} />
        </g>
      );
    }
    case 'oval':
      return (
        <g>
          <ellipse cx={it.x + it.w / 2} cy={it.y + it.h / 2} rx={it.w / 2} ry={it.h / 2} fill="var(--surface)" stroke="currentColor" stroke-width={1.5} />
          <Label x={it.x + it.w / 2} y={it.y + it.h / 2} text={it.label} />
        </g>
      );
    case 'actor': {
      const { x, y } = it;
      return (
        <g fill="none" stroke="currentColor" stroke-width={1.6} stroke-linecap="round">
          <circle cx={x} cy={y + 7} r={7} />
          <path d={`M${x} ${y + 14}v18M${x - 11} ${y + 21}h22M${x} ${y + 32}l-9 13M${x} ${y + 32}l9 13`} />
          <g stroke="none" fill="currentColor">
            <Label x={x} y={y + 58} text={it.label} />
          </g>
        </g>
      );
    }
    case 'frame':
      return (
        <g>
          <rect x={it.x} y={it.y} width={it.w} height={it.h} rx={4} fill="none" stroke="currentColor" stroke-width={1.5} />
          {it.label && <Label x={it.x + 8} y={it.y + 12} text={it.label} anchor="start" bold size={12} />}
        </g>
      );
    case 'lifeline':
      return <line x1={it.x} y1={it.y1} x2={it.x} y2={it.y2} stroke="currentColor" stroke-width={1.3} stroke-dasharray="5 4" />;
    case 'text':
      return <Label x={it.x} y={it.y} text={it.label} size={it.size || 13} bold={it.bold} anchor={it.anchor || 'middle'} />;
    case 'loop': {
      const { cx, cy, r } = it;
      return (
        <g fill="none" stroke="currentColor" stroke-width={1.5}>
          <path d={`M${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx} ${cy - r}`} marker-end={`url(#${id}-a)`} />
          {it.label && (
            <g stroke="none" fill="currentColor">
              <Label x={cx + r + 6} y={cy} text={it.label} anchor="start" size={12} />
            </g>
          )}
        </g>
      );
    }
    case 'arrow': {
      const pts = [it.from, ...(it.via || []), it.to];
      const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
      const head = it.head || 'arrow';
      const marker = head === 'none' ? undefined : `url(#${id}-${head === 'arrow' ? 'a' : head === 'triangle' ? 't' : 'd'})`;
      const mid = pts[Math.floor(pts.length / 2) - (pts.length % 2 ? 0 : 1)];
      const mid2 = pts[Math.floor(pts.length / 2)];
      return (
        <g>
          <path d={d} fill="none" stroke="currentColor" stroke-width={1.5} stroke-dasharray={it.dash ? '5 4' : undefined} marker-end={marker} />
          {it.label && <Label x={(mid[0] + mid2[0]) / 2} y={(mid[1] + mid2[1]) / 2 - 9} text={it.label} size={12} />}
        </g>
      );
    }
  }
}

export function DiagramSvg({ d, upto, label }: { d: D; upto?: number; label?: string }) {
  const id = useRef('dg' + ++uid).current;
  const shown = upto ?? d.steps.length;
  return (
    <svg viewBox={`0 0 ${d.w} ${d.h}`} class="diagram" role="img" aria-label={label || d.title} font-family="var(--font-body)">
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="currentColor" />
        </marker>
        <marker id={`${id}-t`} viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse">
          <path d="M1 1L11 6L1 11Z" fill="var(--surface)" stroke="currentColor" stroke-width="1.3" />
        </marker>
        <marker id={`${id}-d`} viewBox="0 0 16 10" refX="15" refY="5" markerWidth="16" markerHeight="10" orient="auto-start-reverse">
          <path d="M1 5L8 1L15 5L8 9Z" fill="var(--surface)" stroke="currentColor" stroke-width="1.3" />
        </marker>
      </defs>
      {d.items.map((it, i) => (
        <g key={i} class={'d-item' + (it.s > shown ? ' d-hide' : it.s === shown && upto !== undefined ? ' d-new' : '')}>
          <Item it={it} id={id} />
        </g>
      ))}
    </svg>
  );
}

/** Diagram with a "how to draw it" step player. */
export function HowToDraw({ d, compact }: { d: D; compact?: boolean }) {
  const n = d.steps.length;
  const [step, setStep] = useState(n);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setStep((s) => {
        if (s >= n) {
          setPlaying(false);
          return n;
        }
        return s + 1;
      });
    }, 2200);
    return () => clearInterval(t);
  }, [playing, n]);
  const play = () => {
    setStep(1);
    setPlaying(true);
  };
  const atEnd = step >= n && !playing;
  return (
    <figure class="howto">
      <div class="howto-fig">
        <DiagramSvg d={d} upto={step} />
      </div>
      <figcaption>
        <div class="row between">
          <b class="display">{d.title}</b>
          {!compact && (
            <span class="muted small">
              {atEnd ? `${n} steps` : `Step ${step} of ${n}`}
            </span>
          )}
        </div>
        {!atEnd && <p class="howto-step">{d.steps[step - 1]}</p>}
        {!compact && (
          <div class="row howto-ctl">
            <button class="btn" onClick={() => (playing ? setPlaying(false) : atEnd ? play() : setPlaying(true))}>
              {playing ? <Pause size={18} /> : <Play size={18} />}
              {playing ? 'Pause' : atEnd ? 'How to draw it' : 'Play'}
            </button>
            {!atEnd && (
              <>
                <button class="icon-btn" aria-label="Previous step" disabled={step <= 1} onClick={() => (setPlaying(false), setStep((s) => Math.max(1, s - 1)))}>
                  <ChevronLeft />
                </button>
                <button class="icon-btn" aria-label="Next step" onClick={() => (setPlaying(false), setStep((s) => Math.min(n, s + 1)))}>
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
