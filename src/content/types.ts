/* Content format. Every unit file exports a `Unit`. The validator (scripts/validate.ts)
   checks that every syllabus topic exists and that every field below is filled. */

export type Importance = 1 | 2 | 3; // 3 = must do, 2 = should do, 1 = read once
export type Speaker = 'T' | 'C'; // T = Toasty (asks), C = Chai Sir (explains)
export type Expr = 'confused' | 'shocked' | 'happy' | 'thinking' | 'explaining' | 'neutral';

/** One spoken line. `t` may hold step cues like "[2]" before a word: the scene moves to
    step 2 when that word is spoken. Cues are removed from captions and audio. */
export interface ReelLine {
  s: Speaker;
  x: Expr;
  t: string;
}

export interface Point {
  k: string; // bold keyword
  t: string; // short explanation
}

/* ---------- Diagram: simple, hand-drawable, drawn step by step ---------- */
export type DItem =
  | { k: 'box'; x: number; y: number; w: number; h: number; label: string; s: number; fill?: 'accent' | 'soft' | 'none'; round?: boolean }
  | { k: 'oval'; x: number; y: number; w: number; h: number; label: string; s: number }
  | { k: 'actor'; x: number; y: number; label: string; s: number }
  | { k: 'frame'; x: number; y: number; w: number; h: number; label?: string; s: number }
  | { k: 'arrow'; from: [number, number]; to: [number, number]; s: number; label?: string; dash?: boolean; head?: 'arrow' | 'none' | 'triangle' | 'diamond'; via?: [number, number][] }
  | { k: 'text'; x: number; y: number; label: string; s: number; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean }
  | { k: 'lifeline'; x: number; y1: number; y2: number; s: number }
  | { k: 'loop'; cx: number; cy: number; r: number; s: number; label?: string };

export interface Diagram {
  title: string;
  w: number;
  h: number;
  items: DItem[];
  /** steps[i] explains how to draw step i+1 by hand */
  steps: string[];
}

export interface Table {
  head: string[];
  rows: string[][];
}

export interface ModelAnswer {
  definition: string;
  diagram?: Diagram;
  table?: Table;
  points: Point[];
  example: string;
  pros?: string[];
  cons?: string[];
  when?: string;
  conclusion: string;
}

export type Tag = 'cie' | 'likely' | 'read';

export interface ExamQuestion {
  id: string;
  q: string;
  marks: number;
  tag: Tag;
  /** Only for tag 'cie': which paper it came from, e.g. "CIE 1". */
  paper?: string;
  answer: ModelAnswer;
  /** What the examiner looks for. Used for self-scoring. */
  marking: string[];
}

export interface QuizQ {
  q: string;
  options: string[]; // 3 or 4, first is NOT necessarily correct
  a: number; // index of correct option
  why: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface Topic {
  id: string; // e.g. "u1-ethics"
  syllabus: string; // exact syllabus phrase this topic covers
  title: string;
  idea: string; // one line
  importance: Importance;
  /** Optional for units 2–5 (speed mode): only the most important topics get a reel. */
  reel?: {
    scene: string; // scene key in src/reel/scenes/uN.tsx, or 'diagram' = build the topic diagram step by step
    lines: ReelLine[];
    recap: string; // one-line recap shown at the end
  };
  points: Point[]; // exam points
  diagram: Diagram;
  trick: string; // memory trick
  mistake: string; // common mistake
  quiz: QuizQ[]; // exactly 3 (unit 1); 0 or 3 elsewhere
  cards: Flashcard[]; // exactly 3 (unit 1); 0 or 3 elsewhere
  questions: ExamQuestion[]; // unit 1: at least 1; elsewhere may be empty
}

export interface Unit {
  n: number;
  title: string;
  short: string;
  topics: Topic[];
}
