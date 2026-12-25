/* Two original characters drawn in SVG.
   Toasty: a slice of toast who asks the doubts. Chai Sir: a glass of cutting chai who explains.
   Expressions: neutral, confused, shocked, happy, thinking, explaining.
   The open mouth is scaled from the voice loudness via `mouthRef` (no re-render). */
import { memo } from 'preact/compat';
import type { Ref } from 'preact';
import type { Expr } from '../content/types';

interface Face {
  browL: string;
  browR: string;
  look: [number, number]; // pupil offset
  eyeScale: number;
  mouth: string; // closed mouth path for this expression
  happyEyes?: boolean;
  armL: string;
  armR: string;
}

/* ---------------- Toasty ---------------- */
const T_EYE_L = [46, 62];
const T_EYE_R = [74, 62];
function toastyFace(x: Expr): Face {
  const armDown = 'M24 84 Q12 92 14 104';
  const armDownR = 'M96 84 Q108 92 106 104';
  switch (x) {
    case 'confused':
      return { browL: 'M37 47 Q46 41 54 46', browR: 'M66 44 Q74 47 83 45', look: [-2, -3], eyeScale: 1, mouth: 'M51 88 q4 -4 8 0 t8 0', armL: armDown, armR: 'M96 82 Q110 70 102 56' };
    case 'shocked':
      return { browL: 'M37 42 Q46 36 54 41', browR: 'M66 41 Q74 36 83 42', look: [0, 0], eyeScale: 1.18, mouth: 'M60 82 m-6 6 a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0', armL: 'M24 82 Q8 72 12 58', armR: 'M96 82 Q112 72 108 58' };
    case 'happy':
      return { browL: 'M38 46 Q46 42 54 46', browR: 'M66 46 Q74 42 82 46', look: [0, 0], eyeScale: 1, happyEyes: true, mouth: 'M48 84 Q60 98 72 84 Z', armL: 'M24 82 Q10 74 10 62', armR: 'M96 82 Q110 74 110 62' };
    case 'thinking':
      return { browL: 'M38 47 Q46 44 54 47', browR: 'M66 43 Q74 40 82 45', look: [3, -4], eyeScale: 0.95, mouth: 'M54 89 Q60 87 67 89', armL: armDown, armR: 'M96 84 Q86 98 70 94' };
    case 'explaining':
      return { browL: 'M38 47 Q46 43 54 47', browR: 'M66 47 Q74 43 82 47', look: [0, 1], eyeScale: 1, mouth: 'M51 86 Q60 93 69 86', armL: armDown, armR: 'M96 82 Q112 76 112 62' };
    default:
      return { browL: 'M38 47 Q46 44 54 47', browR: 'M66 47 Q74 44 82 47', look: [0, 1], eyeScale: 1, mouth: 'M52 87 Q60 92 68 87', armL: armDown, armR: armDownR };
  }
}

function Eyes({ f, cx, white, pupil }: { f: Face; cx: number[][]; white: string; pupil: string }) {
  return (
    <g class="eyes">
      {cx.map(([x, y], i) =>
        f.happyEyes ? (
          <path key={i} d={`M${x - 7} ${y + 2} Q${x} ${y - 7} ${x + 7} ${y + 2}`} fill="none" stroke={pupil} stroke-width={3.4} stroke-linecap="round" />
        ) : (
          <g key={i} transform={`translate(${x} ${y}) scale(${f.eyeScale})`}>
            <ellipse rx={8.5} ry={9.5} fill={white} />
            <circle cx={f.look[0]} cy={f.look[1]} r={4.3} fill={pupil} />
            <circle cx={f.look[0] + 1.6} cy={f.look[1] - 1.8} r={1.4} fill="#fff" />
          </g>
        )
      )}
    </g>
  );
}

export const Toasty = memo(function Toasty({ expr, mouthRef, active }: { expr: Expr; mouthRef?: Ref<SVGGElement>; active: boolean }) {
  const f = toastyFace(expr);
  return (
    <svg viewBox="0 0 120 140" class={'char toasty' + (active ? ' active' : '')} role="img" aria-label={`Toasty, ${expr}`}>
      <g class="char-body">
        <g stroke="#5b3410" stroke-width={4.5} stroke-linecap="round" fill="none">
          <path d="M50 114 L47 131" />
          <path d="M70 114 L73 131" />
          <path d={f.armL} />
          <path d={f.armR} />
        </g>
        <ellipse cx={44} cy={133} rx={8} ry={4} fill="#5b3410" />
        <ellipse cx={76} cy={133} rx={8} ry={4} fill="#5b3410" />
        <path d="M22 52 C10 30 28 10 46 19 C53 6 69 6 75 19 C93 10 111 30 98 52 L97 108 Q97 117 88 117 L32 117 Q23 117 23 108 Z" fill="#f4c57f" stroke="#b8651f" stroke-width={7} stroke-linejoin="round" />
        <g fill="#e3a65a" opacity={0.7}>
          <circle cx={34} cy={100} r={2.2} />
          <circle cx={88} cy={104} r={2.6} />
          <circle cx={82} cy={36} r={2} />
          <circle cx={38} cy={34} r={1.8} />
        </g>
        <path d={f.browL} stroke="#5b3410" stroke-width={3.4} fill="none" stroke-linecap="round" />
        <path d={f.browR} stroke="#5b3410" stroke-width={3.4} fill="none" stroke-linecap="round" />
        <Eyes f={f} cx={[T_EYE_L, T_EYE_R]} white="#fff" pupil="#2b1606" />
        <ellipse cx={35} cy={78} rx={6} ry={3.6} fill="#ef8572" opacity={0.55} />
        <ellipse cx={85} cy={78} rx={6} ry={3.6} fill="#ef8572" opacity={0.55} />
        <path class="mouth-closed" d={f.mouth} fill={expr === 'happy' ? '#6b1d12' : 'none'} stroke="#5b3410" stroke-width={3} stroke-linecap="round" stroke-linejoin="round" />
        <g class="mouth-open" ref={mouthRef}>
          <ellipse cx={60} cy={88} rx={7} ry={6} fill="#6b1d12" />
          <ellipse cx={60} cy={91.5} rx={4} ry={2} fill="#e86a5c" />
        </g>
        {expr === 'confused' && <path class="char-mark" d="M104 24 q0 -8 7 -8 q7 0 7 7 q0 5 -6 7 v4 M112 41 v1" stroke="var(--u, #f5a524)" stroke-width={3.4} fill="none" stroke-linecap="round" />}
        {expr === 'shocked' && <path class="char-mark" d="M16 22 l-6 -8 M24 16 l-2 -10 M8 32 l-9 -3" stroke="var(--u, #f5a524)" stroke-width={3} stroke-linecap="round" />}
      </g>
    </svg>
  );
});

/* ---------------- Chai Sir ---------------- */
const C_EYE_L = [47, 70];
const C_EYE_R = [73, 70];
function chaiFace(x: Expr): Face {
  const down = 'M30 84 Q18 94 20 106';
  const downR = 'M90 84 Q102 94 100 106';
  switch (x) {
    case 'explaining':
      return { browL: 'M37 54 L56 55', browR: 'M64 55 L83 53', look: [0, 1], eyeScale: 1, mouth: 'M53 99 Q60 103 67 99', armL: down, armR: 'M90 82 Q108 72 106 52' };
    case 'happy':
      return { browL: 'M37 54 Q46 49 56 54', browR: 'M64 54 Q74 49 83 54', look: [0, 0], eyeScale: 1, happyEyes: true, mouth: 'M51 97 Q60 108 69 97 Z', armL: 'M30 82 Q14 76 14 62', armR: 'M90 82 Q106 76 106 62' };
    case 'thinking':
      return { browL: 'M37 55 L56 54', browR: 'M64 52 L83 49', look: [3, -4], eyeScale: 1, mouth: 'M55 100 L66 99', armL: down, armR: 'M90 86 Q84 102 68 104' };
    case 'shocked':
      return { browL: 'M37 50 Q46 45 56 50', browR: 'M64 50 Q74 45 83 50', look: [0, 0], eyeScale: 1.12, mouth: 'M60 96 m-5 4 a5 6 0 1 0 10 0 a5 6 0 1 0 -10 0', armL: 'M30 82 Q14 72 18 58', armR: 'M90 82 Q106 72 102 58' };
    case 'confused':
      return { browL: 'M37 53 Q46 48 56 53', browR: 'M64 55 L83 56', look: [-2, -2], eyeScale: 1, mouth: 'M53 100 q3 -3 7 0 t7 0', armL: down, armR: downR };
    default:
      return { browL: 'M37 55 L56 55', browR: 'M64 55 L83 55', look: [0, 1], eyeScale: 1, mouth: 'M54 99 Q60 102 66 99', armL: down, armR: downR };
  }
}

export const ChaiSir = memo(function ChaiSir({ expr, mouthRef, active }: { expr: Expr; mouthRef?: Ref<SVGGElement>; active: boolean }) {
  const f = chaiFace(expr);
  return (
    <svg viewBox="0 0 120 140" class={'char chai' + (active ? ' active' : '')} role="img" aria-label={`Chai Sir, ${expr}`}>
      <g class="char-body">
        <g class="steam" stroke="#d9d4cc" stroke-width={3} fill="none" stroke-linecap="round" opacity={0.75}>
          <path d="M46 18 q-5 -6 0 -11 q5 -5 0 -9" />
          <path d="M60 16 q-5 -6 0 -11 q5 -5 0 -9" />
          <path d="M74 18 q-5 -6 0 -11 q5 -5 0 -9" />
        </g>
        <g stroke="#3a2412" stroke-width={4} stroke-linecap="round" fill="none">
          <path d="M50 120 L47 133" />
          <path d="M70 120 L73 133" />
          <path d={f.armL} />
          <path d={f.armR} />
        </g>
        <ellipse cx={44} cy={134} rx={8} ry={4} fill="#3a2412" />
        <ellipse cx={76} cy={134} rx={8} ry={4} fill="#3a2412" />
        {/* glass */}
        <path d="M22 26 L98 26 L90 115 Q89 121 83 121 L37 121 Q31 121 30 115 Z" fill="#e7eef2" opacity={0.45} />
        <path d="M25 42 L95 42 L90 115 Q89 121 83 121 L37 121 Q31 121 30 115 Z" fill="#c9732e" />
        <path d="M25 42 L95 42 L94 51 L26 51 Z" fill="#eab878" />
        <g stroke="#fff" stroke-width={1.6} opacity={0.28}>
          <path d="M35 30 L38 116" />
          <path d="M47 30 L48.5 118" />
          <path d="M73 30 L71.5 118" />
          <path d="M85 30 L82 116" />
        </g>
        <path d="M22 26 L98 26 L90 115 Q89 121 83 121 L37 121 Q31 121 30 115 Z" fill="none" stroke="#cfe0ea" stroke-width={3} stroke-linejoin="round" />
        <rect x={19} y={22} width={82} height={7} rx={3.5} fill="#eef5f9" />
        {/* face */}
        <path d={f.browL} stroke="#2a170a" stroke-width={4.2} fill="none" stroke-linecap="round" />
        <path d={f.browR} stroke="#2a170a" stroke-width={4.2} fill="none" stroke-linecap="round" />
        <Eyes f={f} cx={[C_EYE_L, C_EYE_R]} white="#fffaf2" pupil="#24140a" />
        <g fill="none" stroke="#2a170a" stroke-width={2.6}>
          <circle cx={47} cy={70} r={11.5} />
          <circle cx={73} cy={70} r={11.5} />
          <path d="M58.5 69 Q60 66 61.5 69" />
        </g>
        <path d="M44 92 Q52 84 60 90 Q68 84 76 92 Q70 92 66 95 Q62 92 60 93 Q58 92 54 95 Q50 92 44 92 Z" fill="#2a170a" />
        <path class="mouth-closed" d={f.mouth} fill={expr === 'happy' ? '#5a160c' : 'none'} stroke="#2a170a" stroke-width={2.8} stroke-linecap="round" />
        <g class="mouth-open" ref={mouthRef}>
          <ellipse cx={60} cy={100} rx={6} ry={5} fill="#5a160c" />
        </g>
        {expr === 'happy' && <path class="char-mark" d="M106 30 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill="var(--u, #f5a524)" />}
      </g>
    </svg>
  );
});
