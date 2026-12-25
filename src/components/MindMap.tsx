/* Interactive mind map: tap to expand/collapse, drag to move, pinch or wheel to zoom,
   fit to screen, recall mode (labels hidden, tap to reveal), export PNG.
   Narrow screens use a one-sided tree so text stays readable at 360 px. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Eye, EyeOff, ImageDown, Maximize2, Minus, Plus } from 'lucide-preact';
import atk400 from '../assets/fonts/atkinson-400.woff2?url';
import atk700 from '../assets/fonts/atkinson-700.woff2?url';

export interface MNode {
  id: string;
  label: string;
  kind: 'root' | 'branch' | 'leaf';
  hue?: number; // colour by topic
  color?: string; // explicit colour (units)
  stars?: number;
  children?: MNode[];
}

interface Laid {
  n: MNode;
  x: number; // left edge
  y: number; // centre
  w: number;
  h: number;
  lines: string[];
  side: 1 | -1;
  depth: number;
  parent?: Laid;
  color: string;
  indent?: boolean; // narrow screens: indented tree, children below the parent
}

const FONT = { root: 18, branch: 15, leaf: 14 };
const MAXW = { root: 150, branch: 168, leaf: 196 };
const PADX = 12;
const LH = 19;
const GAPY = 10;
const GAPX = 44;
const INFO_W = 34;
const INDENT = 26;
const MAXW_NARROW = { root: 230, branch: 200, leaf: 220 };

let measureCtx: CanvasRenderingContext2D | null = null;
function wrap(text: string, size: number, bold: boolean, max: number): { lines: string[]; w: number } {
  measureCtx ||= document.createElement('canvas').getContext('2d');
  const ctx = measureCtx!;
  ctx.font = `${bold ? 700 : 400} ${size}px Atkinson, system-ui, sans-serif`;
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width));
  return { lines, w: Math.ceil(w) };
}

interface Palette {
  bg: string;
  text: string;
  muted: string;
  surface: string;
  line: string;
  hue: (h: number) => string;
  hueSoft: (h: number) => string;
}
function palette(light: boolean): Palette {
  return light
    ? { bg: '#ffffff', text: '#17160f', muted: '#59564e', surface: '#ffffff', line: '#cfcabf', hue: (h) => `hsl(${h} 70% 36%)`, hueSoft: (h) => `hsl(${h} 70% 93%)` }
    : { bg: '#0f0f11', text: '#f4f2ed', muted: '#aeaaa2', surface: '#18181b', line: '#3a3a40', hue: (h) => `hsl(${h} 78% 62%)`, hueSoft: (h) => `hsl(${h} 35% 17%)` };
}

function layout(root: MNode, open: Set<string>, twoSided: boolean, pal: Palette): Laid[] {
  const out: Laid[] = [];
  const size = (n: MNode) => {
    const k = n.kind;
    const extra = n.stars ? 18 : 0;
    const { lines, w } = wrap(n.label, FONT[k], k !== 'leaf', (twoSided ? MAXW : MAXW_NARROW)[k]);
    const info = k === 'branch' && n.hue !== undefined ? INFO_W : 0; // room for the "i" button
    return { lines, w: Math.max(w + PADX * 2, n.stars ? 64 : 0) + info, h: lines.length * LH + 14 + extra };
  };
  const vis = (n: MNode) => (open.has(n.id) && n.children ? n.children : []);
  if (!twoSided) {
    // indented tree: reads top to bottom like notes, fits a 360 px phone at full size
    let y = 0;
    const walk = (n: MNode, depth: number, parent?: Laid) => {
      const s = size(n);
      const color = n.color || (n.hue !== undefined ? pal.hue(n.hue) : parent ? parent.color : pal.hue(30));
      const l: Laid = { n, x: depth * INDENT, y: y + s.h / 2, w: s.w, h: s.h, lines: s.lines, side: 1, depth, parent, color, indent: true };
      out.push(l);
      y += s.h + (depth === 0 ? GAPY * 1.6 : 8);
      for (const c of vis(n)) walk(c, depth + 1, l);
      if (depth === 1 && vis(n).length) y += 6;
    };
    walk(root, 0);
    return out;
  }
  // subtree heights
  const hcache = new Map<string, number>();
  const sub = (n: MNode): number => {
    const own = size(n).h;
    const kids = vis(n);
    const k = kids.reduce((s, c) => s + sub(c), 0) + Math.max(0, kids.length - 1) * GAPY;
    const v = Math.max(own, k);
    hcache.set(n.id, v);
    return v;
  };
  const rs = size(root);
  const rootColor = root.color || pal.hue(30);
  const r: Laid = { n: root, x: -rs.w / 2, y: 0, w: rs.w, h: rs.h, lines: rs.lines, side: 1, depth: 0, color: rootColor };
  out.push(r);
  const place = (p: Laid, kids: MNode[], side: 1 | -1) => {
    const total = kids.reduce((s, c) => s + sub(c), 0) + Math.max(0, kids.length - 1) * GAPY;
    let y = p.y - total / 2;
    for (const c of kids) {
      const h = hcache.get(c.id)!;
      const s = size(c);
      const color = c.color || (c.hue !== undefined ? pal.hue(c.hue) : p.color);
      const x = side === 1 ? p.x + p.w + GAPX : p.x - GAPX - s.w;
      const l: Laid = { n: c, x, y: y + h / 2, w: s.w, h: s.h, lines: s.lines, side, depth: p.depth + 1, parent: p, color };
      out.push(l);
      place(l, vis(c), side);
      y += h + GAPY;
    }
  };
  const kids = vis(root);
  if (twoSided && kids.length > 3) {
    const half = Math.ceil(kids.length / 2);
    place(r, kids.slice(0, half), 1);
    place(r, kids.slice(half), -1);
  } else place(r, kids, 1);
  return out;
}

function Star({ x, y, fill }: { x: number; y: number; fill: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 2.6 : 6;
    return `${x + Math.cos(a) * r},${y + Math.sin(a) * r}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} />;
}

function NodeG({ l, pal, recall, revealed, onTap, onInfo }: { l: Laid; pal: Palette; recall: boolean; revealed: boolean; onTap: () => void; onInfo?: () => void }) {
  const k = l.n.kind;
  const hidden = recall && k !== 'root' && !revealed;
  const fill = k === 'root' ? l.color : k === 'branch' ? (l.n.hue !== undefined ? pal.hueSoft(l.n.hue) : pal.surface) : pal.surface;
  const ink = k === 'root' ? '#15110a' : pal.text;
  const top = l.y - l.h / 2;
  const hasKids = !!l.n.children?.length;
  return (
    <g class="mm-node" data-kind={k}>
      <rect
        x={l.x}
        y={top}
        width={l.w}
        height={l.h}
        rx={k === 'leaf' ? 10 : 12}
        fill={fill}
        stroke={k === 'root' ? 'none' : l.color}
        stroke-width={k === 'branch' ? 2 : 1.4}
        onClick={onTap}
        style={{ cursor: 'pointer' }}
      />
      {hidden ? (
        <g pointer-events="none">
          {l.lines.map((_, i) => (
            <rect key={i} x={l.x + PADX} y={top + 9 + i * LH} width={Math.max(30, l.w - PADX * 2 - i * 18)} height={11} rx={5} fill={pal.line} />
          ))}
        </g>
      ) : (
        <text x={l.x + PADX} y={top + 7 + LH / 2 + 2} font-size={FONT[k]} font-weight={k === 'leaf' ? 400 : 700} fill={ink} font-family="Atkinson, system-ui, sans-serif" pointer-events="none" dominant-baseline="middle">
          {l.lines.map((ln, i) => (
            <tspan key={i} x={l.x + PADX} y={top + 7 + LH / 2 + 1 + i * LH}>
              {ln}
            </tspan>
          ))}
        </text>
      )}
      {!!l.n.stars && !hidden && (
        <g pointer-events="none">
          {[0, 1, 2].map((i) => (
            <Star key={i} x={l.x + PADX + 6 + i * 14} y={l.y + l.h / 2 - 12} fill={i < l.n.stars! ? l.color : pal.line} />
          ))}
        </g>
      )}
      {hasKids && k !== 'root' && (
        <g pointer-events="none">
          <circle cx={l.side === 1 ? l.x + l.w : l.x} cy={top + 2} r={8} fill={l.color} />
          <text x={l.side === 1 ? l.x + l.w : l.x} y={top + 3} font-size={13} font-weight={700} text-anchor="middle" dominant-baseline="middle" fill="#111">
            {l.n.children!.length}
          </text>
        </g>
      )}
      {onInfo && k === 'branch' && (
        <g class="mm-info" onClick={onInfo} style={{ cursor: 'pointer' }}>
          <rect x={l.x + l.w - INFO_W} y={top} width={INFO_W} height={l.h} fill="transparent" />
          <circle cx={l.x + l.w - INFO_W / 2 - 2} cy={l.y} r={12} fill={pal.surface} stroke={l.color} stroke-width={1.5} />
          <text x={l.x + l.w - INFO_W / 2 - 2} y={l.y + 1} font-size={15} font-weight={700} text-anchor="middle" dominant-baseline="middle" fill={pal.text} pointer-events="none">
            i
          </text>
        </g>
      )}
    </g>
  );
}

function Links({ laid, pal }: { laid: Laid[]; pal: Palette }) {
  return (
    <g fill="none">
      {laid
        .filter((l) => l.parent)
        .map((l) => {
          const p = l.parent!;
          if (l.indent) {
            const px = p.x + 12;
            const top = p.y + p.h / 2;
            return <path key={l.n.id} d={`M${px} ${top} V${l.y - 8} Q${px} ${l.y} ${px + 8} ${l.y} H${l.x}`} stroke={l.color} stroke-width={l.depth === 1 ? 2.5 : 2} opacity={0.8} />;
          }
          const x1 = l.side === 1 ? p.x + p.w : p.x;
          const x2 = l.side === 1 ? l.x : l.x + l.w;
          const mx = (x1 + x2) / 2;
          return <path key={l.n.id} d={`M${x1} ${p.y} C${mx} ${p.y} ${mx} ${l.y} ${x2} ${l.y}`} stroke={l.color} stroke-width={l.depth === 1 ? 3 : 2} opacity={0.8} />;
        })}
      {laid.length && <rect width={0} height={0} fill={pal.bg} />}
    </g>
  );
}

function bbox(laid: Laid[]) {
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const l of laid) {
    x0 = Math.min(x0, l.x - 34);
    x1 = Math.max(x1, l.x + l.w + 34);
    y0 = Math.min(y0, l.y - l.h / 2);
    y1 = Math.max(y1, l.y + l.h / 2);
  }
  return { x0, y0, x1, y1 };
}

export function MindMap({ root, light, title, onInfo, fileName }: { root: MNode; light: boolean; title: string; onInfo?: (id: string) => void; fileName: string }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set([root.id]));
  const [recall, setRecall] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [twoSided, setTwoSided] = useState(() => innerWidth >= 720);
  const [fontsReady, setFontsReady] = useState(false);
  const pal = palette(light);
  const box = useRef<HTMLDivElement>(null);
  const g = useRef<SVGGElement>(null);
  const view = useRef({ x: 0, y: 0, s: 1 });
  const moved = useRef(false);

  useEffect(() => {
    document.fonts?.ready.then(() => setFontsReady(true));
    const r = () => setTwoSided(innerWidth >= 720);
    addEventListener('resize', r);
    return () => removeEventListener('resize', r);
  }, []);
  const laid = useMemo(() => layout(root, open, twoSided, pal), [root, open, twoSided, light, fontsReady]);

  const apply = () => {
    const v = view.current;
    if (g.current) g.current.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.s})`;
  };
  const fit = (mode: 'all' | 'start' = 'all') => {
    const el = box.current;
    if (!el) return;
    const b = bbox(laid);
    const W = el.clientWidth;
    const H = el.clientHeight;
    let s = Math.min(W / (b.x1 - b.x0 + 24), H / (b.y1 - b.y0 + 24), 1.4);
    if (mode === 'start') s = Math.max(Math.min(s, 1.1), 0.92); // keep text readable at first sight
    const v = view.current;
    v.s = s;
    v.x = W / 2 - ((b.x0 + b.x1) / 2) * s;
    v.y = mode === 'start' && (b.y1 - b.y0) * s > H ? 16 - b.y0 * s : H / 2 - ((b.y0 + b.y1) / 2) * s;
    if (mode === 'start' && (b.x1 - b.x0) * s > W) v.x = 12 - b.x0 * s;
    if (laid[0]?.indent && (mode === 'start' || s < 0.7)) {
      // narrow tree: keep full size, pinned to the top left; drag down to read the rest
      v.s = mode === 'start' ? 1 : Math.max(s, 0.7);
      v.x = 14;
      v.y = 14 - b.y0 * v.s;
    }
    apply();
  };
  useLayoutEffect(() => fit('start'), [twoSided, fontsReady]);

  /* ---------- pan / pinch / wheel ---------- */
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; s: number; cx: number; cy: number } | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const down = (e: PointerEvent) => {
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 1) {
      moved.current = false;
      start.current = { x: e.clientX, y: e.clientY };
    }
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s: view.current.s, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
    }
  };
  const move = (e: PointerEvent) => {
    const prev = pts.current.get(e.pointerId);
    if (!prev) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const v = view.current;
    if (pts.current.size === 2 && pinch.current) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt(pinch.current.cx, pinch.current.cy, (pinch.current.s * d) / pinch.current.d);
      moved.current = true;
      return;
    }
    if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 6) {
      if (!moved.current) (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      moved.current = true;
    }
    if (moved.current) {
      v.x += e.clientX - prev.x;
      v.y += e.clientY - prev.y;
      apply();
    }
  };
  const up = (e: PointerEvent) => {
    pts.current.delete(e.pointerId);
    if (pts.current.size < 2) pinch.current = null;
  };
  const zoomAt = (cx: number, cy: number, s: number) => {
    const el = box.current!.getBoundingClientRect();
    const v = view.current;
    s = Math.max(0.3, Math.min(3, s));
    const px = cx - el.left;
    const py = cy - el.top;
    v.x = px - ((px - v.x) * s) / v.s;
    v.y = py - ((py - v.y) * s) / v.s;
    v.s = s;
    apply();
  };
  useEffect(() => {
    const el = box.current!;
    const w = (e: WheelEvent) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, view.current.s * (e.deltaY > 0 ? 0.9 : 1.1));
    };
    el.addEventListener('wheel', w, { passive: false });
    return () => el.removeEventListener('wheel', w);
  }, []);

  const tap = (n: MNode) => {
    if (moved.current) return;
    if (recall && n.kind !== 'root' && !revealed.has(n.id)) {
      setRevealed(new Set(revealed).add(n.id));
      return;
    }
    if (n.children?.length) {
      const o = new Set(open);
      if (o.has(n.id)) {
        o.delete(n.id);
        const drop = (m: MNode) => m.children?.forEach((c) => (o.delete(c.id), drop(c)));
        drop(n);
      } else o.add(n.id);
      setOpen(o);
    } else if (onInfo && n.kind === 'leaf') {
      // leaves belong to a topic: open its sheet
      const owner = laid.find((l) => l.n === n)?.parent;
      if (owner && owner.n.kind === 'branch' && !owner.n.color) onInfo(owner.n.id);
    }
  };
  const expandAll = () => {
    const o = new Set<string>();
    const walk = (m: MNode) => {
      if (m.children?.length) {
        o.add(m.id);
        m.children.forEach(walk);
      }
    };
    walk(root);
    setOpen(o);
    requestAnimationFrame(() => fit('all'));
  };

  const exportPng = async () => {
    const b = bbox(laid);
    const lp = palette(true);
    const lightLaid = layout(root, open, true, lp);
    const w = Math.ceil(b.x1 - b.x0 + 40);
    const h = Math.ceil(b.y1 - b.y0 + 90);
    const toData = async (u: string) => {
      const buf = await (await fetch(u)).arrayBuffer();
      let s = '';
      new Uint8Array(buf).forEach((c) => (s += String.fromCharCode(c)));
      return 'data:font/woff2;base64,' + btoa(s);
    };
    let fontCss = '';
    try {
      fontCss = `@font-face{font-family:Atkinson;font-weight:400;src:url(${await toData(atk400)})}@font-face{font-family:Atkinson;font-weight:700;src:url(${await toData(atk700)})}`;
    } catch {
      /* system font fallback */
    }
    const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    // render the light version off-screen through the same components
    const { render } = await import('preact');
    render(
      <svg xmlns="http://www.w3.org/2000/svg" width={w * 2} height={h * 2} viewBox={`${b.x0 - 20} ${b.y0 - 70} ${w} ${h}`}>
        <style>{fontCss}</style>
        <rect x={b.x0 - 20} y={b.y0 - 70} width={w} height={h} fill="#fff" />
        <text x={b.x0} y={b.y0 - 36} font-size={22} font-weight={700} font-family="Atkinson, sans-serif" fill="#111">
          {title}
        </text>
        <Links laid={lightLaid} pal={lp} />
        {lightLaid.map((l) => (
          <NodeG key={l.n.id} l={l} pal={lp} recall={false} revealed onTap={() => {}} />
        ))}
      </svg>,
      svgEl
    );
    const markup = svgEl.innerHTML;
    const img = new Image();
    const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = w * 2;
      c.height = h * 2;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      c.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }, 'image/png');
    };
    img.src = url;
  };

  return (
    <div class="mm">
      <div class="mm-tools" role="toolbar" aria-label="Mind map tools">
        <button class="chip" onClick={() => fit('all')}>
          <Maximize2 size={18} /> Fit
        </button>
        <button class="chip" onClick={expandAll}>
          Open all
        </button>
        <button class="chip" aria-pressed={recall} onClick={() => (setRecall(!recall), setRevealed(new Set()))}>
          {recall ? <EyeOff size={18} /> : <Eye size={18} />} Recall
        </button>
        <button class="chip" onClick={exportPng}>
          <ImageDown size={18} /> PNG
        </button>
      </div>
      {recall && <p class="muted small mm-hint">Labels are hidden. Say the answer, then tap a box to check yourself.</p>}
      <div class="mm-box" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <svg class="mm-svg" role="img" aria-label={`${title}. Tap a box to open it.`}>
          <g ref={g} class="mm-g">
            <Links laid={laid} pal={pal} />
            {laid.map((l) => (
              <NodeG key={l.n.id} l={l} pal={pal} recall={recall} revealed={revealed.has(l.n.id)} onTap={() => tap(l.n)} onInfo={onInfo && l.n.kind === 'branch' && !l.n.color ? () => !moved.current && onInfo(l.n.id) : undefined} />
            ))}
          </g>
        </svg>
        <div class="mm-zoom">
          <button class="icon-btn" aria-label="Zoom in" onClick={() => zoomAt(box.current!.getBoundingClientRect().left + box.current!.clientWidth / 2, box.current!.getBoundingClientRect().top + box.current!.clientHeight / 2, view.current.s * 1.2)}>
            <Plus />
          </button>
          <button class="icon-btn" aria-label="Zoom out" onClick={() => zoomAt(box.current!.getBoundingClientRect().left + box.current!.clientWidth / 2, box.current!.getBoundingClientRect().top + box.current!.clientHeight / 2, view.current.s / 1.2)}>
            <Minus />
          </button>
        </div>
      </div>
    </div>
  );
}
